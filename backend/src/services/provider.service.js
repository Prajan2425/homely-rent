import Technician from "../models/Technician.js";
import Vehicle from "../models/Vehicle.js";
import Driver from "../models/Driver.js";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import { HttpError } from "../utils/httpError.js";
import { asString, escapeRegex } from "../utils/query.js";

const verifiedIds = (role) => User.find({ role, verification: "VERIFIED", isActive: true }).distinct("_id");
const PUBLIC_USER = "name profileImageUrl verification city";

const listTechnicians = async (query) => {
    const filter = { user: { $in: await verifiedIds("TECHNICIAN") } };
    if (asString(query.trade)) filter.trade = query.trade;
    if (asString(query.area)) filter.areas = { $regex: escapeRegex(query.area), $options: "i" };
    return Technician.find(filter).populate("user", PUBLIC_USER).limit(100);
};

const myTechnicianProfile = (user) => Technician.findOne({ user: user._id });

const saveTechnician = async (data, user) => {
    // Keep service ids stable for services that did not change name.
    const existing = await Technician.findOne({ user: user._id });
    const services = data.services.map((s) => ({ ...s, _id: existing?.services.find((e) => e.name === s.name)?._id }));
    const profile = existing ?? new Technician({ user: user._id });
    profile.set({ ...data, services: services.map(({ _id, ...s }) => (_id ? { _id, ...s } : s)) });
    return profile.save();
};

const listVehicles = async (query) => {
    const filter = { isActive: true, owner: { $in: await verifiedIds("MOVER") } };
    if (asString(query.type)) filter.type = query.type;
    return Vehicle.find(filter).populate("owner", PUBLIC_USER).populate("driver", "name").sort({ fare: 1 }).limit(100);
};

const myFleet = (user) => Vehicle.find({ owner: user._id }).populate("driver");
const myDrivers = (user) => Driver.find({ owner: user._id });

export const assertOwnDriver = async (driverId, ownerId) => {
    if (driverId && !(await Driver.exists({ _id: driverId, owner: ownerId }))) {
        throw new HttpError(400, "Driver does not belong to your fleet.");
    }
};

const createVehicle = async (data, user) => {
    await assertOwnDriver(data.driver, user._id);
    return Vehicle.create({ ...data, owner: user._id });
};

const updateVehicle = async (id, data, user) => {
    await assertOwnDriver(data.driver, user._id);
    const vehicle = await Vehicle.findOneAndUpdate({ _id: id, owner: user._id }, data, { returnDocument: "after", runValidators: true });
    if (!vehicle) throw new HttpError(404, "Vehicle not found.");
    return vehicle;
};

const removeVehicle = async (id, user) => {
    if (await Booking.exists({ vehicle: id, status: { $in: ["PENDING", "ACCEPTED"] } })) {
        throw new HttpError(409, "This vehicle has active bookings.");
    }
    const result = await Vehicle.deleteOne({ _id: id, owner: user._id });
    if (!result.deletedCount) throw new HttpError(404, "Vehicle not found.");
    return { message: "Vehicle deleted" };
};

const createDriver = (data, user) => Driver.create({ ...data, owner: user._id });

const removeDriver = async (id, user) => {
    const result = await Driver.deleteOne({ _id: id, owner: user._id });
    if (!result.deletedCount) throw new HttpError(404, "Driver not found.");
    await Vehicle.updateMany({ driver: id }, { $unset: { driver: 1 } });
    return { message: "Driver removed" };
};

export default {
    listTechnicians, myTechnicianProfile, saveTechnician, listVehicles, myFleet, myDrivers,
    createVehicle, updateVehicle, removeVehicle, createDriver, removeDriver,
};
