import { Resend } from 'resend';
import config from '../config/config.js';

let resend = null;

// Created lazily: the Resend SDK throws if the key is empty, which must not crash the whole server at boot.
const getClient = () => {
    if (!config.resendEmailApiKey) throw new Error("RESEND_EMAIL_API_KEY is not configured");
    if (!resend) resend = new Resend(config.resendEmailApiKey);
    return resend;
};

const sendEmail = async ({ recipient, subject, html }) => {
    const { error } = await getClient().emails.send({
        from: config.emailFrom,
        to: recipient,
        subject,
        html,
    });

    if (error) throw new Error(error.message || "Failed to send email");
};

export default sendEmail;
