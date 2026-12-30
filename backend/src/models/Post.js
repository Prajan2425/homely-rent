import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    author: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    excerpt: String,
    content: { type: String, required: true },
    coverImageUrl: String,
    published: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model("Post", postSchema);
