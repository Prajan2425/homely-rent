import express from "express";
import c from "../controllers/community.controller.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import validate from "../middlewares/validator.js";
import { uploadImage } from "../middlewares/upload.js";
import * as s from "../libs/schemas/index.js";

export const chatRoute = express.Router();
chatRoute.get("/", c.conversations);
chatRoute.post("/", validate(s.conversation), c.startChat);
chatRoute.get("/:id/messages", c.messages);
chatRoute.post("/:id/messages", validate(s.message), c.sendMessage);

export const roommateRoute = express.Router();
roommateRoute.use(roleBasedAuth("TENANT"));
roommateRoute.get("/me", c.myRoommateProfile);
roommateRoute.put("/me", validate(s.roommate), c.saveRoommateProfile);
roommateRoute.get("/matches", c.matches);

export const postRoute = express.Router();
const admin = [auth, roleBasedAuth()];
postRoute.get("/", c.listPosts);
postRoute.get("/:slug", c.getPost);
postRoute.post("/", ...admin, uploadImage, validate(s.post), c.createPost);
postRoute.patch("/:id", ...admin, uploadImage, validate(s.postUpdate), c.updatePost);
postRoute.delete("/:id", ...admin, c.removePost);
