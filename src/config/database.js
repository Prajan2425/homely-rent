import mongoose from "mongoose";
import config from "./config.js";

let connection = null;

function connectDB() {
    if (!connection) {
        connection = mongoose
            .connect(config.mongodbURL, { serverSelectionTimeoutMS: 10000 })
            .then((m) => {
                console.log("MongoDB connected successfully");
                return m;
            })
            .catch((err) => {
                connection = null; 
                throw err;
            });
    }
    return connection;
}

export default connectDB;
