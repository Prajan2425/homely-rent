import express from "express";
import c from "../controllers/booking.controller.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import validate from "../middlewares/validator.js";
import * as s from "../libs/schemas/index.js";

export const bookingRoute = express.Router();
bookingRoute.post("/", validate(s.booking), c.create);
bookingRoute.get("/", c.list);
bookingRoute.get("/:id", c.getById);
bookingRoute.patch("/:id/status", validate(s.bookingStatus), c.updateStatus);
bookingRoute.post("/:id/confirm-move-in", c.confirmMoveIn);
bookingRoute.patch("/:id/driver", roleBasedAuth("MOVER"), validate(s.assignDriver), c.assignDriver);

export const paymentRoute = express.Router();
paymentRoute.get("/", c.payments);
paymentRoute.post("/khalti/initiate", validate(s.initiatePayment), c.pay);
paymentRoute.post("/khalti/verify", validate(s.verifyPayment), c.verifyPayment);
