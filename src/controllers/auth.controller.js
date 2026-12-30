import authService from "../services/auth.service.js";
import jwt from "../utils/jwt.js";
import config from "../config/config.js";

const cookieOptions = { httpOnly: true, secure: config.isProduction, sameSite: config.auth.cookieSameSite };

const startSession = (res, user, status = 200) => {
    const token = jwt.createToken({ _id: String(user._id) });
    res.cookie("authToken", token, { ...cookieOptions, maxAge: config.auth.cookieMaxAgeMs });
    res.status(status).json({ user, token });
};

export default {
    register: async (req, res) => startSession(res, await authService.register(req.body, req.file), 201),
    login: async (req, res) => startSession(res, await authService.login(req.body)),
    logout: (req, res) => res.clearCookie("authToken", cookieOptions).json({ message: "Logged out" }),
    forgotPassword: async (req, res) => res.json(await authService.forgotPassword(req.body.email)),
    resetPassword: async (req, res) => res.json(await authService.resetPassword(req.body)),
};
