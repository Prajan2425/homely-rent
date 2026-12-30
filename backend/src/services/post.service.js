import crypto from "node:crypto";
import Post from "../models/Post.js";
import { uploadImageFiles } from "../utils/fileUploader.js";
import { HttpError } from "../utils/httpError.js";
import { asString, parsePagination } from "../utils/query.js";

export const slugify = (title) => title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

const list = (query) => {
    const { limit, offset } = parsePagination(query);
    const filter = { published: true };
    if (asString(query.category)) filter.category = query.category;
    return Post.find(filter).select("-content").sort({ createdAt: -1 }).skip(offset).limit(limit);
};

const getBySlug = async (slug) => {
    const post = await Post.findOne({ slug, published: true }).populate("author", "name");
    if (!post) throw new HttpError(404, "Post not found.");
    return post;
};

const cover = async (file) => (file ? { coverImageUrl: (await uploadImageFiles([file]))[0] } : {});

const create = async (data, file, user) =>
    Post.create({ ...data, ...(await cover(file)), author: user._id, slug: `${slugify(data.title)}-${crypto.randomBytes(3).toString("hex")}` });

const update = async (id, data, file) => {
    const post = await Post.findByIdAndUpdate(id, { ...data, ...(await cover(file)) }, { returnDocument: "after", runValidators: true });
    if (!post) throw new HttpError(404, "Post not found.");
    return post;
};

const remove = async (id) => {
    if (!(await Post.findByIdAndDelete(id))) throw new HttpError(404, "Post not found.");
    return { message: "Post deleted" };
};

export default { list, getBySlug, create, update, remove };
