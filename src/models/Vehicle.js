import mongoose from "mongoose";
import { VEHICLE_TYPES } from "../constants/index.js";

const vehicleSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: VEHICLE_TYPES, required: true },
    plateNumber: { type: String, required: true, unique: true, uppercase: true, trim: true },
    capacityKg: { type: Number, required: true },
    fare: { type: Number, required: true, min: 1 },
    driver: { type: mongoose.Schema.ObjectId, ref: "Driver" },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model("Vehicle", vehicleSchema);
