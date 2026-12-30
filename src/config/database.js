import mongoose from "mongoose";
import config from "./config.js";

let connection = null;

// Cached so it is safe to call on every request (serverless) and at startup.
function connectDB() {
    if (!connection) {
        connection = mongoose
            .connect(config.mongodbURL, { serverSelectionTimeoutMS: 10000 })
            .then((m) => {
                console.log("MongoDB connected successfully");
                return m;
            })
            .catch((err) => {
                connection = null; // allow a retry on the next call
                throw err;
            });
    }
    return connection;
}

export default connectDB;
