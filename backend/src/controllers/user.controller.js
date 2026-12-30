import userService from "../services/user.service.js";
import dashboardService from "../services/dashboard.service.js";
import Notification from "../models/Notification.js";

export default {
    me: (req, res) => res.json(req.user),
    updateMe: async (req, res) => res.json(await userService.updateProfile(req.user, req.body, req.file)),
    submitId: async (req, res) => res.json(await userService.submitId(req.user, req.file)),
    dashboard: async (req, res) => res.json(await dashboardService.summary(req.user)),
    saved: async (req, res) => res.json(await userService.getSaved(req.user)),
    save: async (req, res) => res.json(await userService.toggleSaved(req.user, req.params.id, true)),
    unsave: async (req, res) => res.json(await userService.toggleSaved(req.user, req.params.id, false)),
    notifications: async (req, res) => res.json(await Notification.find({ user: req.user._id }).sort({ _id: -1 }).limit(50)),
    readNotifications: async (req, res) => {
        await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
        res.json({ message: "Marked as read" });
    },
    // admin
    list: async (req, res) => res.json(await userService.list(req.query)),
    idDocument: async (req, res) => res.json(await userService.getIdDocument(req.params.id)),
    review: async (req, res) => res.json(await userService.review(req.params.id, req.body)),
    setActive: async (req, res) => res.json(await userService.setActive(req.params.id, req.body.isActive)),
};
