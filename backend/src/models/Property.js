import mongoose from "mongoose";
import { FACILITIES, PROPERTY_STATUS, PROPERTY_TYPES, SHARING, STAY_TYPES } from "../constants/index.js";

const propertySchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    type: { type: String, enum: PROPERTY_TYPES, required: true },
    city: { type: String, required: true, trim: true },
    area: { type: String, required: true, trim: true },
    address: String,
    lat: Number,
    lng: Number,
    rent: { type: Number, required: true, min: 1 },
    stayType: { type: String, enum: STAY_TYPES, default: "LONG_TERM" },
    minStayMonths: { type: Number, default: 1 },
    sharing: { type: String, enum: SHARING, default: "ENTIRE" },
    facilities: [{ type: String, enum: FACILITIES }],
    description: String,
    imageUrls: [String],
    status: { type: String, enum: PROPERTY_STATUS, default: "DRAFT" },
    watchers: { type: [{ type: mongoose.Schema.ObjectId, ref: "User" }], select: false },
}, { timestamps: true });

propertySchema.index({ status: 1, city: 1, type: 1, rent: 1 });

export default mongoose.model("Property", propertySchema);
