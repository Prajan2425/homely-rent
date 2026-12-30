import axios from "axios";
import config from "../config/config.js";
import { HttpError } from "./httpError.js";

// Khalti works in paisa (1 NPR = 100 paisa)
export const toPaisa = (npr) => Math.round(npr * 100);

const request = async (url, body) => {
    try {
        const { data } = await axios.post(url, body, {
            timeout: 10000,
            headers: { Authorization: `Key ${config.khalti.secretKey}` },
        });
        return data;
    } catch (error) {
        // Lookup answers 400 for expired or cancelled payments but still reports a status.
        if (error.response?.data?.status) return error.response.data;
        console.error("Khalti error:", error.response?.status, error.response?.data ?? error.message);
        throw new HttpError(502, "Payment gateway error. Please try again.");
    }
};

export const initiateKhalti = (body) =>
    request(config.khalti.apiUrl, { return_url: config.khalti.returnUrl, website_url: config.appUrl, ...body });

export const lookupKhalti = (pidx) => request(config.khalti.lookupUrl, { pidx });
