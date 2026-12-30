import jwt from 'jsonwebtoken';
import config from '../config/config.js';

const createToken = (data) =>
    jwt.sign(data, config.jwtSecret, {
        expiresIn: config.auth.tokenExpiresIn,
        algorithm: "HS256",
    });

const verifyToken = (token) =>
    jwt.verify(token, config.jwtSecret, { algorithms: ["HS256"] });

export default { createToken, verifyToken };
