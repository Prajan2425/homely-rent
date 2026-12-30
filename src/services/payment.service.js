import Payment from "../models/Payment.js";
import Booking from "../models/Booking.js";
import { notify } from "./notification.service.js";
import { initiateKhalti, lookupKhalti, toPaisa } from "../utils/payment.js";
import { HttpError } from "../utils/httpError.js";

// Applies Khalti's own answer to our records. Safe to call more than once.
const settle = async (payment) => {
    if (payment.status === "PAID" || payment.status === "REFUND_REQUIRED") return payment;
    const result = await lookupKhalti(payment.pidx);

    if (["Pending", "Initiated"].includes(result.status)) return payment;
    if (result.status !== "Completed") {
        return Payment.findByIdAndUpdate(payment._id, { status: "FAILED" }, { returnDocument: "after" });
    }
    if (Number(result.total_amount) !== toPaisa(payment.amount)) {
        console.error(`Khalti amount mismatch for payment ${payment._id}`);
        throw new HttpError(400, "Payment amount does not match the booking.");
    }

    const claimed = await Booking.findOneAndUpdate(
        { _id: payment.booking, status: { $in: ["ACCEPTED", "COMPLETED"] }, paymentStatus: { $ne: "PAID" } },
        { paymentStatus: "PAID", paidPayment: payment._id },
    );
    // A second verify of the same payment (double click, refresh) is still PAID.
    // Cancelled meanwhile, or paid by another payment: the money must go back.
    const ours = claimed || (await Booking.exists({ _id: payment.booking, paidPayment: payment._id }));
    const status = ours ? "PAID" : "REFUND_REQUIRED";
    const updated = await Payment.findOneAndUpdate(
        { _id: payment._id, status: { $nin: ["PAID", "REFUND_REQUIRED"] } },
        { status, transactionId: result.transaction_id },
        { returnDocument: "after" },
    );
    if (!updated) return Payment.findById(payment._id);

    const message = status === "PAID" ? `Rs. ${payment.amount} payment received.` : `Rs. ${payment.amount} must be refunded. Contact support.`;
    await Promise.all([payment.payer, payment.payee].map((id) => notify(id, { title: "Payment update", message, link: `/bookings/${payment.booking}` })));
    return updated;
};

const initiate = async (bookingId, user) => {
    const booking = await Booking.findOne({ _id: bookingId, customer: user._id });
    if (!booking) throw new HttpError(404, "Booking not found.");
    if (!["ACCEPTED", "COMPLETED"].includes(booking.status)) throw new HttpError(409, "The provider has not accepted this booking.");
    if (booking.paymentStatus === "PAID") throw new HttpError(409, "Already paid.");

    // Reuse an open payment so the customer is not charged twice.
    const open = await Payment.findOne({ booking: bookingId, status: "PENDING" }).sort({ _id: -1 });
    if (open) {
        const current = await settle(open);
        if (current.status === "PAID") throw new HttpError(409, "Already paid.");
        if (current.status === "PENDING") return { pidx: current.pidx, payment_url: current.paymentUrl };
    }

    const data = await initiateKhalti({
        amount: toPaisa(booking.amount),
        purchase_order_id: String(booking._id),
        purchase_order_name: booking.serviceName,
        customer_info: { name: user.name, email: user.email, phone: user.phone },
    });
    if (!data.pidx) throw new HttpError(502, "Payment gateway error. Please try again.");
    await Payment.create({ booking: booking._id, payer: user._id, payee: booking.provider, amount: booking.amount, pidx: data.pidx, paymentUrl: data.payment_url });
    return data;
};

const verify = async (pidx, user) => {
    const payment = await Payment.findOne({ pidx, payer: user._id });
    if (!payment) throw new HttpError(404, "Payment not found.");
    return settle(payment);
};

const history = (user) =>
    Payment.find({ $or: [{ payer: user._id }, { payee: user._id }] }).sort({ _id: -1 }).limit(100).populate("booking", "type serviceName date");

export default { initiate, verify, history };
