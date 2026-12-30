import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";
import Property from "../models/Property.js";
import Vehicle from "../models/Vehicle.js";
import Driver from "../models/Driver.js";
import Notification from "../models/Notification.js";
import { Conversation, Message } from "../models/Chat.js";

const counts = async (Model, match, field) =>
    Object.fromEntries((await Model.aggregate([{ $match: match }, { $group: { _id: `$${field}`, n: { $sum: 1 } } }])).map((r) => [r._id, r.n]));

const summary = async (user) => {
    const id = user._id;
    const side = user.role === "TENANT" ? "customer" : "provider";
    const conversations = await Conversation.find({ participants: id }).distinct("_id");
    const data = {
        role: user.role,
        verification: user.verification,
        bookings: await counts(Booking, { [side]: id }, "status"),
        unreadMessages: await Message.countDocuments({ conversation: { $in: conversations }, sender: { $ne: id }, readAt: null }),
        unreadNotifications: await Notification.countDocuments({ user: id, isRead: false }),
    };
    if (user.role === "TENANT") data.savedHomes = user.savedProperties.length;
    if (user.role === "OWNER") data.listings = await counts(Property, { owner: id }, "status");
    if (user.role === "MOVER") {
        data.vehicles = await Vehicle.countDocuments({ owner: id });
        data.drivers = await Driver.countDocuments({ owner: id });
    }
    if (side === "provider") {
        const [total] = await Payment.aggregate([{ $match: { payee: id, status: "PAID" } }, { $group: { _id: null, sum: { $sum: "$amount" } } }]);
        data.earnings = total?.sum ?? 0;
    }
    return data;
};

export default { summary };
