import mongoose from "mongoose";
import { ROLES, VERIFICATION } from "../constants/index.js";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, minLength: 3, maxLength: 50 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, select: false },
    passwordChangedAt: Date,
    role: { type: String, enum: Object.values(ROLES), default: ROLES.TENANT },
    city: String,
    profileImageUrl: String,
    isActive: { type: Boolean, default: true },
    verification: { type: String, enum: VERIFICATION, default: "UNSUBMITTED" },
    verificationNote: String,
    idDocument: { type: { publicId: String, format: String }, select: false },
    savedProperties: [{ type: mongoose.Schema.ObjectId, ref: "Property" }],
}, { timestamps: true });

userSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.password;
        delete ret.idDocument;
        delete ret.passwordChangedAt;
        return ret;
    },
});

export default mongoose.model("User", userSchema);
