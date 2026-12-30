import service from "../services/property.service.js";
import { userFromToken, tokenFromCookie } from "../middlewares/auth.js";

export default {
    search: async (req, res) => res.json(await service.search(req.query)),
    getById: async (req, res) => {
        const token = req.headers.authorization?.replace(/^Bearer /, "") ?? tokenFromCookie(req.headers.cookie);
        res.json(await service.getById(req.params.id, await userFromToken(token)));
    },
    mine: async (req, res) => res.json(await service.mine(req.user)),
    create: async (req, res) => res.status(201).json(await service.create(req.body, req.files, req.user)),
    update: async (req, res) => res.json(await service.update(req.params.id, req.body, req.files, req.user)),
    remove: async (req, res) => res.json(await service.remove(req.params.id, req.user)),
    watch: async (req, res) => res.json(await service.watch(req.params.id, req.user)),
};
