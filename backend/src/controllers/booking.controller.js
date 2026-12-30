import s from "../services/booking.service.js";
import payments from "../services/payment.service.js";

export default {
    create: async (req, res) => res.status(201).json(await s.create(req.body, req.user)),
    list: async (req, res) => res.json(await s.list(req.query, req.user)),
    getById: async (req, res) => res.json(await s.getById(req.params.id, req.user)),
    updateStatus: async (req, res) => res.json(await s.updateStatus(req.params.id, req.body.status, req.user)),
    confirmMoveIn: async (req, res) => res.json(await s.confirmMoveIn(req.params.id, req.user)),
    assignDriver: async (req, res) => res.json(await s.assignDriver(req.params.id, req.body.driverId, req.user)),
    pay: async (req, res) => res.json(await payments.initiate(req.body.bookingId, req.user)),
    verifyPayment: async (req, res) => res.json(await payments.verify(req.body.pidx, req.user)),
    payments: async (req, res) => res.json(await payments.history(req.user)),
};
