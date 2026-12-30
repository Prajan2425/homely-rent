import Notification from "../models/Notification.js";
import User from "../models/User.js";
import sendEmail from "../utils/email.js";
import config from "../config/config.js";
import { emitToUser } from "../utils/socket.js";

const escapeHtml = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// A failed notification must never fail the action that triggered it.
export const notify = async (userId, { title, message, link }) => {
    try {
        const note = await Notification.create({ user: userId, title, message, link });
        emitToUser(userId, "notification", note);
        const user = await User.findById(userId);
        if (user && config.resendEmailApiKey) {
            const anchor = link ? `<p><a href="${config.appUrl}${link}">Open Homely</a></p>` : "";
            await sendEmail({ recipient: user.email, subject: title, html: `<p>${escapeHtml(message)}</p>${anchor}` });
        }
    } catch (error) {
        console.error("Notification failed:", error.message);
    }
};
