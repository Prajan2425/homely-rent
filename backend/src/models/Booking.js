import mongoose from "mongoose";
import { BOOKING_STATUS, BOOKING_TYPES, PAYMENT_STATUS } from "../constants/index.js";

const ref = (model) => ({ type: mongoose.Schema.ObjectId, ref: model });

const bookingSchema = new mongoose.Schema({
    type: { type: String, enum: BOOKING_TYPES, required: true },
    customer: { ...ref("User"), required: true, index: true },
    provider: { ...ref("User"), required: true, index: true },
    property: ref("Property"),
    vehicle: ref("Vehicle"),
    driver: ref("Driver"),
    serviceName: String,
    date: { type: String, required: true }, // YYYY-MM-DD
    timeSlot: String,
    durationMonths: Number,
    address: String,
    pickupAddress: String,
    dropoffAddress: String,
    notes: String,
    amount: { type: Number, required: true },
    status: { type: String, enum: BOOKING_STATUS, default: "PENDING" },
    paymentStatus: { type: String, enum: PAYMENT_STATUS, default: "PENDING" },
    paidPayment: ref("Payment"),
    moveInConfirmedBy: [ref("User")],
    // Present only while a slot is taken. The unique index stops double booking.
    slotKey: { type: String, unique: true, sparse: true },
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
