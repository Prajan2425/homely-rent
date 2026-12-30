import multer from "multer";
import { HttpError } from "../utils/httpError.js";

const IMAGES = ["image/jpeg", "image/png", "image/webp"];
const make = (types, files) =>
    multer({
        storage: multer.memoryStorage(),
        limits: { fileSize: 4 * 1024 * 1024, files },
        fileFilter: (req, file, cb) =>
            types.includes(file.mimetype) ? cb(null, true) : cb(new HttpError(400, "Unsupported file type.")),
    });

export const uploadImages = make(IMAGES, 8).array("images", 8);
export const uploadImage = make(IMAGES, 1).single("image");
export const uploadIdDocument = make([...IMAGES, "application/pdf"], 1).single("idDocument");
