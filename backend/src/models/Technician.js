import mongoose from "mongoose";
import { TRADES } from "../constants/index.js";

const technicianSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.ObjectId, ref: "User", required: true, unique: true },
    trade: { type: String, enum: TRADES, required: true, index: true },
    areas: [String],
    services: [{ name: { type: String, required: true }, price: { type: Number, required: true, min: 1 } }],
    // day: 0 = Sunday ... 6 = Saturday
    schedule: [{ _id: false, day: Number, from: String, to: String, off: Boolean }],
}, { timestamps: true });

export default mongoose.model("Technician", technicianSchema);
