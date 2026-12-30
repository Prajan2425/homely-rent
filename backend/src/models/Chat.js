import mongoose from "mongoose";

const ref = (model) => ({ type: mongoose.Schema.ObjectId, ref: model });

const conversationSchema = new mongoose.Schema({
    key: { type: String, unique: true }, // sorted participant ids
    participants: [{ ...ref("User"), index: true }],
    property: ref("Property"),
    lastMessage: String,
}, { timestamps: true });

const messageSchema = new mongoose.Schema({
    conversation: { ...ref("Conversation"), required: true, index: true },
    sender: { ...ref("User"), required: true },
    text: { type: String, required: true, maxLength: 2000 },
    readAt: Date,
}, { timestamps: true });

export const Conversation = mongoose.model("Conversation", conversationSchema);
export const Message = mongoose.model("Message", messageSchema);
