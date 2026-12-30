import { Server } from "socket.io";
import config from "./config.js";
import { tokenFromCookie, userFromToken } from "../middlewares/auth.js";
import { setIO } from "../utils/socket.js";

// Sending goes through REST (validated there); the socket only pushes events to clients.
export default function initSocket(httpServer) {
    const io = new Server(httpServer, { cors: { origin: config.corsOrigins, credentials: true } });

    io.use(async (socket, next) => {
        try {
            const user = await userFromToken(socket.handshake.auth?.token ?? tokenFromCookie(socket.handshake.headers.cookie));
            if (!user) return next(new Error("Unauthorized"));
            socket.data.userId = String(user._id);
            next();
        } catch (error) {
            next(error);
        }
    });
    io.on("connection", (socket) => socket.join(`user:${socket.data.userId}`));

    setIO(io);
    return io;
}
