import User from "../models/User.js";
import Property from "../models/Property.js";
import { notify } from "./notification.service.js";
import { privateUrl, uploadImageFiles, uploadPrivate } from "../utils/fileUploader.js";
import { HttpError } from "../utils/httpError.js";
import { asString, parsePagination } from "../utils/query.js";

const updateProfile = async (user, data, file) => {
    Object.assign(user, data);
    if (file) [user.profileImageUrl] = await uploadImageFiles([file]);
    return user.save();
};

const submitId = async (user, file) => {
    if (!file) throw new HttpError(400, "An ID document is required.");
    if (user.verification === "VERIFIED") throw new HttpError(409, "Already verified.");
    user.idDocument = await uploadPrivate(file);
    user.verification = "PENDING";
    return user.save();
};

const list = async (query) => {
    const { limit, offset } = parsePagination(query);
    const filter = {};
    if (asString(query.role)) filter.role = query.role;
    if (asString(query.verification)) filter.verification = query.verification;
    return User.find(filter).sort({ _id: -1 }).skip(offset).limit(limit);
};

const getIdDocument = async (id) => {
    const user = await User.findById(id).select("+idDocument");
    if (!user?.idDocument?.publicId) throw new HttpError(404, "No document found.");
    return { url: privateUrl(user.idDocument) };
};

const review = async (id, { status, note }) => {
    const user = await User.findByIdAndUpdate(id, { verification: status, verificationNote: note }, { returnDocument: "after" });
    if (!user) throw new HttpError(404, "User not found.");
    if (status === "REJECTED") await Property.updateMany({ owner: id, status: "AVAILABLE" }, { status: "HIDDEN" });
    await notify(id, { title: `Verification ${status.toLowerCase()}`, message: note || `Your account is now ${status.toLowerCase()}.`, link: "/profile" });
    return user;
};

const setActive = async (id, isActive) => {
    const user = await User.findByIdAndUpdate(id, { isActive }, { returnDocument: "after" });
    if (!user) throw new HttpError(404, "User not found.");
    if (!isActive) await Property.updateMany({ owner: id, status: "AVAILABLE" }, { status: "HIDDEN" });
    return user;
};

const toggleSaved = async (user, propertyId, save) => {
    if (save && !(await Property.exists({ _id: propertyId }))) throw new HttpError(404, "Property not found.");
    await User.updateOne({ _id: user._id }, { [save ? "$addToSet" : "$pull"]: { savedProperties: propertyId } });
    return { saved: save };
};

const getSaved = async (user) =>
    (await User.findById(user._id).populate({ path: "savedProperties", match: { status: { $nin: ["DRAFT", "HIDDEN"] } } })).savedProperties;

export default { updateProfile, submitId, list, getIdDocument, review, setActive, toggleSaved, getSaved };
