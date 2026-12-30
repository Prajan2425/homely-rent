import express from "express";
import c from "../controllers/property.controller.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import validate from "../middlewares/validator.js";
import { uploadImages } from "../middlewares/upload.js";
import * as s from "../libs/schemas/index.js";

const router = express.Router();
const owner = [auth, roleBasedAuth("OWNER")];
router.get("/", c.search);
router.get("/mine", ...owner, c.mine);
router.get("/:id", c.getById);
router.post("/", ...owner, uploadImages, validate(s.property), c.create);
router.patch("/:id", ...owner, uploadImages, validate(s.propertyUpdate), c.update);
router.delete("/:id", ...owner, c.remove);
router.post("/:id/watch", auth, c.watch);
export default router;
