
import jwt from "jsonwebtoken";
import config from "../config/config.js";

const createToken = (data) => {
    return jwt.sign(data, config.jwtSecret, {
        expiresIn: config.auth.tokenExpiresIn,
        algorithm: "HS256",
        issuer: "mern-app",
    });
};

const verifyToken = (token) => {
    return jwt.verify(token, config.jwtSecret, {
        algorithms: ["HS256"],
        issuer: "mern-app",
    });
};

export default {
    createToken,
    verifyToken,
};
