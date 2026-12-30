import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    licenseNumber: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model("Driver", driverSchema);
