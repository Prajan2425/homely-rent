
import authService from "../services/auth.service.js";
import jwt from "../utils/jwt.js";
import config from "../config/config.js";

const COOKIE_NAME = "authToken";

const cookieOptions = {
    httpOnly: true,
    secure: config.isProduction,
    sameSite: config.auth.cookieSameSite,
    path: "/",
};

const getSafeUser = (user) => {
    const data = user.toObject ? user.toObject() : { ...user };

    
    const sensitiveFields = [
        "password",
        "passwordHash",
        "resetPasswordToken",
        "resetPasswordTokenHash",
        "resetPasswordExpiresAt",
        "refreshToken",
        "__v",
    ];

    sensitiveFields.forEach((field) => delete data[field]);

    return data;
};

const startSession = (res, user, status = 200) => {
    const token = jwt.createToken({
        _id: String(user._id),
    });

    res.cookie(COOKIE_NAME, token, {
        ...cookieOptions,
        maxAge: config.auth.cookieMaxAgeMs,
    });

    return res.status(status).json({
        success: true,
        message: "Authentication successful",
        user: getSafeUser(user),
    });
};


const register = async (req, res) => {
    const user = await authService.register(req.body, req.file);

    return startSession(res, user, 201);
};


const login = async (req, res) => {
    const user = await authService.login(req.body);

    return startSession(res, user);
};


const logout = async (req, res) => {
    res.clearCookie(COOKIE_NAME, cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};


const forgotPassword = async (req, res) => {
    const result = await authService.forgotPassword(req.body.email);

    return res.status(200).json({
        success: true,
        ...result,
    });
};


const resetPassword = async (req, res) => {
    const result = await authService.resetPassword(req.body);

    return res.status(200).json({
        success: true,
        ...result,
    });
};

export default {
    register,
    login,
    logout,
    forgotPassword,
    resetPassword,
};
