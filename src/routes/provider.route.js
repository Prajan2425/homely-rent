import express from "express";
import c from "../controllers/provider.controller.js";
import auth from "../middlewares/auth.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import validate from "../middlewares/validator.js";
import * as s from "../libs/schemas/index.js";

export const technicianRoute = express.Router();
const tech = [auth, roleBasedAuth("TECHNICIAN")];
technicianRoute.get("/", c.listTechnicians);
technicianRoute.get("/me", ...tech, c.myProfile);
technicianRoute.put("/me", ...tech, validate(s.technician), c.saveProfile);

export const transportRoute = express.Router();
const mover = [auth, roleBasedAuth("MOVER")];
transportRoute.get("/vehicles", c.listVehicles);
transportRoute.get("/fleet", ...mover, c.myFleet);
transportRoute.post("/fleet", ...mover, validate(s.vehicle), c.createVehicle);
transportRoute.patch("/fleet/:id", ...mover, validate(s.vehicleUpdate), c.updateVehicle);
transportRoute.delete("/fleet/:id", ...mover, c.removeVehicle);
transportRoute.get("/drivers", ...mover, c.myDrivers);
transportRoute.post("/drivers", ...mover, validate(s.driver), c.createDriver);
transportRoute.delete("/drivers/:id", ...mover, c.removeDriver);
