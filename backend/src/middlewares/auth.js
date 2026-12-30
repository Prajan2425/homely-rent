import jwt from "../utils/jwt.js";
import User from "../models/User.js";

export const tokenFromCookie = (cookie = "") => {
    const match = cookie.match(/(?:^|;\s*)authToken=([^;]+)/);
    return match ? match[1] : null;
};

// Reads the user from the database so that deactivation, verification and
// password changes take effect immediately, not when the token expires.
export const userFromToken = async (token) => {
    if (!token) return null;
    try {
        const { _id, iat } = jwt.verifyToken(token);
        const user = await User.findById(_id);
        if (!user?.isActive) return null;
        if (user.passwordChangedAt && iat < Math.floor(user.passwordChangedAt / 1000)) return null;
        return user;
    } catch (error) {
        if (["JsonWebTokenError", "TokenExpiredError", "CastError"].includes(error.name)) return null;
        throw error;
    }
};

const auth = async (req, res, next) => {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7).trim() : tokenFromCookie(req.headers.cookie);
    const user = await userFromToken(token);
    if (!user) return res.status(401).json({ message: "User not authenticated" });
    req.user = user;
    next();
};

export default auth;
