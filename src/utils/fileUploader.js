import { v2 as cloudinary } from "cloudinary";

const upload = (file, options) =>
    new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream(options, (error, data) => (error ? reject(error) : resolve(data)))
            .end(file.buffer);
    });

export const uploadImageFiles = async (files = []) => {
    const results = await Promise.all(files.map((f) => upload(f, { folder: "homely" })));
    return results.map((r) => r.secure_url);
};

// ID documents are private: they cannot be opened without a signed link.
export const uploadPrivate = async (file) => {
    const r = await upload(file, { folder: "homely/id-documents", type: "authenticated" });
    return { publicId: r.public_id, format: r.format };
};

export const privateUrl = ({ publicId, format }) =>
    cloudinary.utils.private_download_url(publicId, format, {
        type: "authenticated",
        expires_at: Math.floor(Date.now() / 1000) + 300,
    });
