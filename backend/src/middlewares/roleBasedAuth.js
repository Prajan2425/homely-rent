import { ROLES } from "../constants/index.js";

// ADMIN always passes.
const roleBasedAuth = (...allowed) => (req, res, next) => {
    if (req.user?.role === ROLES.ADMIN || allowed.includes(req.user?.role)) return next();
    res.status(403).json({ message: "Access denied" });
};

export const requireVerified = (req, res, next) => {
    if (req.user.role === ROLES.ADMIN || req.user.verification === "VERIFIED") return next();
    res.status(403).json({ message: "Your account must be verified first." });
};

export default roleBasedAuth;
