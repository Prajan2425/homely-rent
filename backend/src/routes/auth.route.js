import express from "express";
import c from "../controllers/auth.controller.js";
import validate from "../middlewares/validator.js";
import { uploadIdDocument } from "../middlewares/upload.js";
import * as s from "../libs/schemas/index.js";

const router = express.Router();
router.post("/register", uploadIdDocument, validate(s.register), c.register);
router.post("/login", validate(s.login), c.login);
router.post("/logout", c.logout);
router.post("/forgot-password", validate(s.forgotPassword), c.forgotPassword);
router.post("/reset-password", validate(s.resetPassword), c.resetPassword);
export default router;
