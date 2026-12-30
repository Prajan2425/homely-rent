import mongoose from "mongoose";
import { PAYMENT_STATUS } from "../constants/index.js";

const paymentSchema = new mongoose.Schema({
    booking: { type: mongoose.Schema.ObjectId, ref: "Booking", required: true, index: true },
    payer: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
    payee: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    pidx: { type: String, required: true, unique: true },
    paymentUrl: String,
    transactionId: String,
    status: { type: String, enum: PAYMENT_STATUS, default: "PENDING" },
}, { timestamps: true });

export default mongoose.model("Payment", paymentSchema);
