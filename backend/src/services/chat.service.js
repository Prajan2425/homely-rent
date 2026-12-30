import { Conversation, Message } from "../models/Chat.js";
import User from "../models/User.js";
import { emitToUser } from "../utils/socket.js";
import { HttpError } from "../utils/httpError.js";
import { parsePagination } from "../utils/query.js";

const start = async ({ recipientId, propertyId }, user) => {
    if (recipientId === String(user._id)) throw new HttpError(400, "You cannot message yourself.");
    if (!(await User.exists({ _id: recipientId, isActive: true }))) throw new HttpError(404, "User not found.");
    const participants = [String(user._id), recipientId].sort();
    return Conversation.findOneAndUpdate(
        { key: participants.join(":") },
        { $setOnInsert: { participants }, ...(propertyId && { $set: { property: propertyId } }) },
        { upsert: true, returnDocument: "after" },
    );
};

const list = (user) =>
    Conversation.find({ participants: user._id }).sort({ updatedAt: -1 })
        .populate("participants", "name role profileImageUrl")
        .populate("property", "title rent area");

const assertMember = async (id, user) => {
    const conversation = await Conversation.findOne({ _id: id, participants: user._id });
    if (!conversation) throw new HttpError(404, "Conversation not found.");
    return conversation;
};

const messages = async (id, query, user) => {
    await assertMember(id, user);
    const { limit, offset } = parsePagination(query, { defaultLimit: 30 });
    await Message.updateMany({ conversation: id, sender: { $ne: user._id }, readAt: null }, { readAt: new Date() });
    const newestFirst = await Message.find({ conversation: id }).sort({ _id: -1 }).skip(offset).limit(limit);
    return newestFirst.reverse();
};

const send = async (id, text, user) => {
    const conversation = await assertMember(id, user);
    const message = await Message.create({ conversation: id, sender: user._id, text });
    conversation.lastMessage = text.slice(0, 120);
    await conversation.save();
    conversation.participants.forEach((p) => emitToUser(p, "message", message));
    return message;
};

export default { start, list, messages, send };
