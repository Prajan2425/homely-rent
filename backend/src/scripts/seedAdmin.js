import bcrypt from "bcrypt";
import mongoose from "mongoose";
import connectDB from "../config/database.js";
import User from "../models/User.js";

const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;

await connectDB();
if (!email || !password || password.length < 12) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) in .env");
    process.exitCode = 1;
} else if (await User.exists({ email: email.toLowerCase() })) {
    console.log("A user with that email already exists; nothing changed.");
} else {
    await User.create({ name: "Homely Admin", email, phone: "0000000000", role: "ADMIN", verification: "VERIFIED", password: await bcrypt.hash(password, 12) });
    console.log("Admin created.");
}
await mongoose.disconnect();
