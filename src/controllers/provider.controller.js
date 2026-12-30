import s from "../services/provider.service.js";

export default {
    listTechnicians: async (req, res) => res.json(await s.listTechnicians(req.query)),
    myProfile: async (req, res) => res.json(await s.myTechnicianProfile(req.user)),
    saveProfile: async (req, res) => res.json(await s.saveTechnician(req.body, req.user)),
    listVehicles: async (req, res) => res.json(await s.listVehicles(req.query)),
    myFleet: async (req, res) => res.json(await s.myFleet(req.user)),
    createVehicle: async (req, res) => res.status(201).json(await s.createVehicle(req.body, req.user)),
    updateVehicle: async (req, res) => res.json(await s.updateVehicle(req.params.id, req.body, req.user)),
    removeVehicle: async (req, res) => res.json(await s.removeVehicle(req.params.id, req.user)),
    myDrivers: async (req, res) => res.json(await s.myDrivers(req.user)),
    createDriver: async (req, res) => res.status(201).json(await s.createDriver(req.body, req.user)),
    removeDriver: async (req, res) => res.json(await s.removeDriver(req.params.id, req.user)),
};
