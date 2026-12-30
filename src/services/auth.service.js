import crypto from "node:crypto";
import bcrypt from "bcrypt";
import config from "../config/config.js";
import User from "../models/User.js";
import ResetPassword from "../models/ResetPassword.js";
import sendEmail from "../utils/email.js";
import { uploadPrivate } from "../utils/fileUploader.js";
import { HttpError } from "../utils/httpError.js";

const ROUNDS = 12;
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", ROUNDS);
const sha256 = (v) => crypto.createHash("sha256").update(v).digest("hex");

const register = async ({ password, ...data }, file) => {
    if (await User.exists({ $or: [{ email: data.email }, { phone: data.phone }] })) {
        throw new HttpError(409, "Email or phone is already registered");
    }
    const extra = file ? { idDocument: await uploadPrivate(file), verification: "PENDING" } : {};
    return User.create({ ...data, ...extra, password: await bcrypt.hash(password, ROUNDS) });
};

const login = async ({ email, password }) => {
    const user = await User.findOne({ email }).select("+password");
    const ok = await bcrypt.compare(password, user?.password ?? DUMMY_HASH);
    if (!user || !ok) throw new HttpError(401, "Invalid credentials");
    if (!user.isActive) throw new HttpError(403, "User is not active");
    return user;
};

const forgotPassword = async (email) => {
    const user = await User.findOne({ email, isActive: true });
    if (user) {
        const token = crypto.randomBytes(32).toString("hex");
        await ResetPassword.updateMany({ userId: user._id, isUsed: false }, { isUsed: true });
        await ResetPassword.create({ userId: user._id, tokenHash: sha256(token) });
        const link = `${config.appUrl}/reset-password?userId=${user._id}&token=${token}`;
        try {
            await sendEmail({
                recipient: email,
                subject: "Reset your Homely password",
                html: `<p><a href="${link}">Reset password</a></p><p>This link expires in 1 hour.</p>`,
            });
        } catch (error) {
            console.error("Failed to send reset email:", error.message);
        }
    }
    return { message: "If an account with that email exists, a reset link has been sent." };
};

const resetPassword = async ({ userId, token, password }) => {
    const record = await ResetPassword.findOneAndUpdate(
        { userId, tokenHash: sha256(token), isUsed: false, expiresAt: { $gt: new Date() } },
        { isUsed: true },
    );
    if (!record) throw new HttpError(400, "Invalid or expired link.");
    await User.findByIdAndUpdate(userId, { password: await bcrypt.hash(password, ROUNDS), passwordChangedAt: new Date() });
    return { message: "Password reset successful" };
};

export default { register, login, forgotPassword, resetPassword };
