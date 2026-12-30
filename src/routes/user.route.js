import express from "express";
import c from "../controllers/user.controller.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import validate from "../middlewares/validator.js";
import { uploadIdDocument, uploadImage } from "../middlewares/upload.js";
import * as s from "../libs/schemas/index.js";

const router = express.Router();
router.use(auth);
router.get("/me", c.me);
router.patch("/me", uploadImage, validate(s.profile), c.updateMe);
router.post("/me/id-document", uploadIdDocument, c.submitId);
router.get("/me/dashboard", c.dashboard);
router.get("/me/saved", c.saved);
router.put("/me/saved/:id", c.save);
router.delete("/me/saved/:id", c.unsave);
router.get("/me/notifications", c.notifications);
router.patch("/me/notifications/read", c.readNotifications);

const admin = roleBasedAuth();
router.get("/", admin, c.list);
router.get("/:id/id-document", admin, c.idDocument);
router.patch("/:id/verification", admin, validate(s.review), c.review);
router.patch("/:id/active", admin, validate(s.setActive), c.setActive);
export default router;
