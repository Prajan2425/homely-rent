import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import config from "./config/config.js";
import connectDB from "./config/database.js";
import connectCloudinary from "./config/cloudinary.js";
import initSocket from "./config/socket.js";
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import propertyRoute from "./routes/property.route.js";
import { technicianRoute, transportRoute } from "./routes/provider.route.js";
import { bookingRoute, paymentRoute } from "./routes/booking.route.js";
import { chatRoute, roommateRoute, postRoute } from "./routes/community.route.js";
import logger from "./middlewares/logger.js";
import auth from "./middlewares/auth.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

const isServerless = Boolean(process.env.VERCEL);

const app = express();

connectCloudinary();

app.set("trust proxy", 1); // correct client IPs behind Vercel / a load balancer

app.use(helmet());
app.use(cors({ origin: config.corsOrigins, credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(logger);

// Health check (does not need the DB connection to respond)
app.get("/health", (req, res) => {
    const dbUp = mongoose.connection.readyState === 1;
    res.status(dbUp ? 200 : 503).json({ status: dbUp ? "ok" : "degraded", db: dbUp ? "up" : "down" });
});

app.get("/", (req, res) => {
    res.json({ status: "OK", version: "1.0.0" });
});

// On serverless platforms there is no startup phase, so connect lazily (cached).
if (isServerless) {
    app.use(async (req, res, next) => {
        await connectDB();
        next();
    });
}

const limiterOptions = { standardHeaders: "draft-7", legacyHeaders: false };
const apiLimiter = rateLimit({ ...limiterOptions, windowMs: 15 * 60 * 1000, limit: 300 });
const authLimiter = rateLimit({ ...limiterOptions, windowMs: 15 * 60 * 1000, limit: 30 });

app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter, authRoute);
app.use("/api/users", userRoute);
app.use("/api/properties", propertyRoute);
app.use("/api/technicians", technicianRoute);
app.use("/api/transport", transportRoute);
app.use("/api/bookings", auth, bookingRoute);
app.use("/api/payments", auth, paymentRoute);
app.use("/api/chats", auth, chatRoute);
app.use("/api/roommates", auth, roommateRoute);
app.use("/api/posts", postRoute);

app.use(notFound);
app.use(errorHandler);

const start = async () => {
    await connectDB();

    const server = app.listen(config.port, () => {
        console.log(`Server started on port ${config.port} (${config.env}).`);
    });
    initSocket(server);

    const shutdown = (signal) => {
        console.log(`${signal} received, shutting down...`);
        server.close(async () => {
            await mongoose.connection.close();
            process.exit(0);
        });
        setTimeout(() => process.exit(1), 10000).unref();
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
};

if (!isServerless && config.env !== "test") {
    start().catch((err) => {
        console.error("Failed to start server:", err.message);
        process.exit(1);
    });
}

export default app;
