import Property from "../models/Property.js";
import User from "../models/User.js";
import Booking from "../models/Booking.js";
import { notify } from "./notification.service.js";
import { uploadImageFiles } from "../utils/fileUploader.js";
import { HttpError } from "../utils/httpError.js";
import { asString, escapeRegex, parsePagination, parseSort } from "../utils/query.js";

export const buildFilters = (query = {}) => {
    const filters = { status: "AVAILABLE" };
    const like = (v) => ({ $regex: escapeRegex(v), $options: "i" });

    const location = asString(query.location);
    if (location) filters.$or = [{ city: like(location) }, { area: like(location) }, { title: like(location) }];
    for (const key of ["type", "sharing", "stayType"]) {
        if (asString(query[key])) filters[key] = query[key];
    }
    const facilities = asString(query.facilities);
    if (facilities) filters.facilities = { $all: facilities.split(",") };
    const min = Number(query.min);
    const max = Number(query.max);
    if (min > 0) filters.rent = { $gte: min };
    if (max > 0) filters.rent = { ...filters.rent, $lte: max };
    return filters;
};

const search = async (query) => {
    const { limit, offset } = parsePagination(query, { defaultLimit: 12, maxLimit: 50 });
    const filters = buildFilters(query);
    const sort = parseSort(asString(query.sort), ["rent", "createdAt"], { createdAt: -1 });
    const [items, total] = await Promise.all([
        Property.find(filters).sort(sort).skip(offset).limit(limit).populate("owner", "name verification profileImageUrl"),
        Property.countDocuments(filters),
    ]);
    return { items, total, limit, offset };
};

const getById = async (id, viewer) => {
    const property = await Property.findById(id).populate("owner", "name verification profileImageUrl createdAt");
    const privileged = viewer && (viewer.role === "ADMIN" || String(property?.owner?._id) === String(viewer._id));
    if (!property || (["DRAFT", "HIDDEN"].includes(property.status) && !privileged)) {
        throw new HttpError(404, "Property not found.");
    }
    return property;
};

const mine = (user) => Property.find({ owner: user._id }).sort({ _id: -1 });

const assertCanPublish = (user) => {
    if (user.role !== "ADMIN" && user.verification !== "VERIFIED") {
        throw new HttpError(403, "Verify your account before publishing. You can save drafts meanwhile.");
    }
};

const create = async ({ publish, ...data }, files, user) => {
    if (publish) assertCanPublish(user);
    return Property.create({
        ...data,
        owner: user._id,
        status: publish ? "AVAILABLE" : "DRAFT",
        imageUrls: await uploadImageFiles(files),
    });
};

const findOwned = async (id, user) => {
    const property = await Property.findById(id).select("+watchers");
    if (!property) throw new HttpError(404, "Property not found.");
    if (user.role !== "ADMIN" && String(property.owner) !== String(user._id)) throw new HttpError(403, "Access denied");
    return property;
};

// Tell everyone who saved or asked to watch this listing.
export const alertWatchers = async (property, message) => {
    const [full, savers] = await Promise.all([
        Property.findById(property._id).select("+watchers"),
        User.find({ savedProperties: property._id }, "_id"),
    ]);
    const ids = new Set([...(full?.watchers ?? []), ...savers.map((u) => u._id)].map(String));
    await Promise.all([...ids].map((id) => notify(id, { title: property.title, message, link: `/properties/${property._id}` })));
};

const update = async (id, data, files, user) => {
    const property = await findOwned(id, user);
    if (data.status === "AVAILABLE") assertCanPublish(user);
    if (data.status && property.status === "RESERVED") {
        throw new HttpError(409, "Cancel or complete the active booking first.");
    }
    const before = { status: property.status, rent: property.rent };
    property.set(data);
    if (files?.length) property.imageUrls = await uploadImageFiles(files);
    await property.save();

    if (property.status === "AVAILABLE" && before.status !== "AVAILABLE") {
        await alertWatchers(property, "This listing is now available.");
    } else if (property.status === "AVAILABLE" && before.rent !== property.rent) {
        await alertWatchers(property, `Rent updated to Rs. ${property.rent}/month.`);
    }
    return getById(id, user);
};

const remove = async (id, user) => {
    const property = await findOwned(id, user);
    if (await Booking.exists({ property: id, status: { $in: ["PENDING", "ACCEPTED"] } })) {
        throw new HttpError(409, "This listing has active bookings.");
    }
    await property.deleteOne();
    return { message: "Property deleted" };
};

const watch = async (id, user) => {
    await getById(id, user);
    await Property.updateOne({ _id: id }, { $addToSet: { watchers: user._id } });
    return { message: "You will be notified when it is available." };
};

export default { search, getById, mine, create, update, remove, watch };
