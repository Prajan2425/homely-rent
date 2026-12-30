import mongoose from "mongoose";

const roommateSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.ObjectId, ref: "User", required: true, unique: true },
    city: { type: String, required: true, lowercase: true, trim: true },
    areas: [{ type: String, lowercase: true, trim: true }],
    budgetMin: { type: Number, required: true },
    budgetMax: { type: Number, required: true },
    gender: { type: String, enum: ["MALE", "FEMALE", "OTHER"], required: true },
    preferredGender: { type: String, enum: ["MALE", "FEMALE", "ANY"], default: "ANY" },
    smoker: { type: Boolean, default: false },
    hasPets: { type: Boolean, default: false },
    sleepSchedule: { type: String, enum: ["EARLY", "LATE", "FLEXIBLE"], default: "FLEXIBLE" },
    cleanliness: { type: Number, min: 1, max: 5, default: 3 },
    occupation: String,
    bio: String,
    isVisible: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model("RoommateProfile", roommateSchema);
