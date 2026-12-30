import Booking from "../models/Booking.js";
import Property from "../models/Property.js";
import Technician from "../models/Technician.js";
import Vehicle from "../models/Vehicle.js";
import User from "../models/User.js";
import { alertWatchers } from "./property.service.js";
import { assertOwnDriver } from "./provider.service.js";
import { notify } from "./notification.service.js";
import { todayNepal } from "../utils/date.js";
import { HttpError } from "../utils/httpError.js";
import { asString, parsePagination } from "../utils/query.js";

const same = (a, b) => String(a?._id ?? a) === String(b?._id ?? b);

const requireProvider = async (id) => {
    if (!(await User.exists({ _id: id, verification: "VERIFIED", isActive: true }))) {
        throw new HttpError(409, "This provider is not available.");
    }
};

// Builds provider, price and slot from the database, never from the client.
const builders = {
    PROPERTY: async (d, user) => {
        const property = await Property.findOne({ _id: d.propertyId, status: "AVAILABLE" });
        if (!property) throw new HttpError(409, "This property is not available.");
        if (d.durationMonths < property.minStayMonths) {
            throw new HttpError(400, `Minimum stay is ${property.minStayMonths} months.`);
        }
        if (await Booking.exists({ property: property._id, customer: user._id, status: { $in: ["PENDING", "ACCEPTED"] } })) {
            throw new HttpError(409, "You already have a request for this property.");
        }
        return { property: property._id, provider: property.owner, amount: property.rent, durationMonths: d.durationMonths, serviceName: property.title };
    },
    TECHNICIAN: async (d) => {
        const tech = await Technician.findById(d.technicianId);
        const service = tech?.services.id(d.serviceId);
        if (!service) throw new HttpError(404, "Service not found.");
        const day = tech.schedule.find((s) => s.day === new Date(d.date).getUTCDay());
        const [from, to] = d.timeSlot.split("-");
        if (!day || day.off || from < day.from || to > day.to) throw new HttpError(409, "The technician is not available then.");
        return { provider: tech.user, amount: service.price, serviceName: service.name, address: d.address, slotKey: `t:${tech.user}:${d.date}:${d.timeSlot}` };
    },
    TRANSPORT: async (d) => {
        const vehicle = await Vehicle.findOne({ _id: d.vehicleId, isActive: true });
        if (!vehicle) throw new HttpError(404, "Vehicle not found.");
        return {
            provider: vehicle.owner, vehicle: vehicle._id, driver: vehicle.driver, amount: vehicle.fare,
            serviceName: `${vehicle.type} shifting`, pickupAddress: d.pickupAddress, dropoffAddress: d.dropoffAddress,
            slotKey: `v:${vehicle._id}:${d.date}:${d.timeSlot}`,
        };
    },
};

const create = async (data, user) => {
    if (data.date < todayNepal()) throw new HttpError(400, "Date cannot be in the past.");
    const built = await builders[data.type](data, user);
    if (same(built.provider, user)) throw new HttpError(400, "You cannot book your own listing.");
    await requireProvider(built.provider);

    let booking;
    try {
        booking = await Booking.create({ ...built, type: data.type, date: data.date, timeSlot: data.timeSlot, notes: data.notes, customer: user._id });
    } catch (error) {
        if (error.code === 11000) throw new HttpError(409, "That time slot is already booked.");
        throw error;
    }
    await notify(booking.provider, { title: "New booking request", message: `${user.name} requested ${booking.serviceName} on ${booking.date}.`, link: `/bookings/${booking._id}` });
    return booking;
};

const populate = (q) =>
    q.populate("customer provider", "name phone verification")
        .populate("property", "title area city rent imageUrls")
        .populate("vehicle", "type plateNumber")
        .populate("driver", "name phone");

// ?as=provider lists requests received; default lists my own bookings.
const list = (query, user) => {
    const { limit, offset } = parsePagination(query);
    const filter = { [query.as === "provider" ? "provider" : "customer"]: user._id };
    if (asString(query.status)) filter.status = query.status;
    if (asString(query.type)) filter.type = query.type;
    return populate(Booking.find(filter).sort({ _id: -1 }).skip(offset).limit(limit));
};

const load = async (id, user) => {
    const booking = await Booking.findById(id);
    if (!booking) throw new HttpError(404, "Booking not found.");
    if (user.role !== "ADMIN" && !same(booking.customer, user) && !same(booking.provider, user)) {
        throw new HttpError(403, "Access denied");
    }
    return booking;
};

const getById = async (id, user) => {
    await load(id, user);
    return populate(Booking.findById(id));
};

// Atomic: only moves the booking if it is still in an expected state.
const transition = async (id, from, update, extra = {}) => {
    const booking = await Booking.findOneAndUpdate({ _id: id, status: { $in: from }, ...extra }, update, { returnDocument: "after" });
    if (!booking) throw new HttpError(409, "The booking changed or cannot move to that status.");
    return booking;
};

const release = (status) => ({ status, $unset: { slotKey: 1 } });

const updateStatus = async (id, status, user) => {
    const booking = await load(id, user);
    const isProvider = same(booking.provider, user);
    const isCustomer = same(booking.customer, user);
    let updated;

    if (status === "ACCEPTED" || status === "REJECTED") {
        if (!isProvider) throw new HttpError(403, "Only the provider can do this.");
        if (booking.status !== "PENDING") throw new HttpError(409, "This request was already handled.");
        if (status === "ACCEPTED" && booking.type === "PROPERTY") {
            // Reserve the property first so two requests cannot both be accepted.
            const reserved = await Property.findOneAndUpdate({ _id: booking.property, status: "AVAILABLE" }, { status: "RESERVED" });
            if (!reserved) throw new HttpError(409, "This property is no longer available.");
            try {
                updated = await transition(id, ["PENDING"], { status });
            } catch (error) {
                await Property.updateOne({ _id: booking.property }, { status: "AVAILABLE" });
                throw error;
            }
        } else {
            updated = await transition(id, ["PENDING"], status === "REJECTED" ? release(status) : { status });
        }
    } else if (status === "CANCELLED") {
        if (!isCustomer && !isProvider) throw new HttpError(403, "Access denied");
        if (booking.paymentStatus === "PAID") throw new HttpError(409, "Paid bookings need a refund. Contact support.");
        const wasAccepted = booking.status === "ACCEPTED";
        updated = await transition(id, [booking.status === "PENDING" ? "PENDING" : "ACCEPTED"], release(status), { paymentStatus: { $ne: "PAID" } });
        if (wasAccepted && booking.type === "PROPERTY") {
            const property = await Property.findOneAndUpdate({ _id: booking.property, status: "RESERVED" }, { status: "AVAILABLE" }, { returnDocument: "after" });
            if (property) await alertWatchers(property, "This listing is available again.");
        }
    } else {
        if (booking.type === "PROPERTY") throw new HttpError(400, "Use the move-in confirmation instead.");
        if (!isProvider) throw new HttpError(403, "Only the provider can complete a job.");
        updated = await transition(id, ["ACCEPTED"], release(status));
    }

    const other = isProvider ? booking.customer : booking.provider;
    await notify(other, { title: `Booking ${status.toLowerCase()}`, message: `${booking.serviceName} on ${booking.date} was ${status.toLowerCase()}.`, link: `/bookings/${id}` });
    return updated;
};

// Both sides confirm the move-in; then the property is marked occupied.
const confirmMoveIn = async (id, user) => {
    const booking = await load(id, user);
    if (!same(booking.customer, user) && !same(booking.provider, user)) throw new HttpError(403, "Access denied");
    if (booking.type !== "PROPERTY" || booking.status !== "ACCEPTED" || booking.paymentStatus !== "PAID") {
        throw new HttpError(409, "Only accepted and paid property bookings can be confirmed.");
    }
    const updated = await transition(id, ["ACCEPTED"], { $addToSet: { moveInConfirmedBy: user._id } });
    if (updated.moveInConfirmedBy.length < 2) return updated;

    await Property.updateOne({ _id: booking.property }, { status: "OCCUPIED" });
    await Booking.updateMany({ property: booking.property, status: "PENDING" }, { status: "REJECTED" });
    return Booking.findByIdAndUpdate(id, { status: "COMPLETED" }, { returnDocument: "after" });
};

const assignDriver = async (id, driverId, user) => {
    await assertOwnDriver(driverId, user._id);
    const booking = await Booking.findOneAndUpdate(
        { _id: id, provider: user._id, type: "TRANSPORT", status: { $in: ["PENDING", "ACCEPTED"] } },
        { driver: driverId },
        { returnDocument: "after" },
    );
    if (!booking) throw new HttpError(404, "Active transport booking not found.");
    return booking;
};

export default { create, list, getById, updateStatus, confirmMoveIn, assignDriver };
