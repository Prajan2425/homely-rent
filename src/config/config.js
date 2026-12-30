import dotenv from "dotenv";

dotenv.config();

const env = process.env;
const nodeEnv = env.NODE_ENV || "development";
const isProduction = nodeEnv === "production";

const list = (value = "") =>
    value.split(",").map((item) => item.trim()).filter(Boolean);

const khaltiApiUrl = env.KHALTI_API_URL || "";

const config = {
    env: nodeEnv,
    isProduction,
    appUrl: env.APP_URL || "http://localhost:3000",
    port: Number(env.PORT) || 5000,
    mongodbURL: env.MONGODB_URL || "",
    jwtSecret: env.JWT_SECRET || "",
    // Comma separated list of allowed frontend origins
    corsOrigins: list(env.CORS_ORIGIN || (isProduction ? "" : "http://localhost:3000")),
    auth: {
        tokenExpiresIn: "1d",
        cookieMaxAgeMs: 24 * 60 * 60 * 1000, // keep in sync with tokenExpiresIn
        cookieSameSite: env.COOKIE_SAME_SITE || "lax",
    },
    cloudinary: {
        cloudName: env.CLOUDINARY_CLOUD_NAME || "",
        apiKey: env.CLOUDINARY_API_KEY || "",
        apiSecret: env.CLOUDINARY_API_SECRET || "",
    },
    khalti: {
        apiUrl: khaltiApiUrl,
        lookupUrl: env.KHALTI_LOOKUP_URL || khaltiApiUrl.replace(/initiate\/?$/, "lookup/"),
        secretKey: env.KHALTI_SECRET_KEY || "",
        returnUrl: env.KHALTI_RETURN_URL || "",
    },
    resendEmailApiKey: env.RESEND_EMAIL_API_KEY || "",
    emailFrom: env.EMAIL_FROM || "onboarding@resend.dev",
};

// ---- Fail fast on bad configuration ----
const required = {
    MONGODB_URL: config.mongodbURL,
    JWT_SECRET: config.jwtSecret,
};

if (isProduction) {
    required.APP_URL = env.APP_URL;
    required.CORS_ORIGIN = config.corsOrigins.length ? "set" : "";
}

const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([name]) => name);

if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
}

if (isProduction && config.jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters in production.");
}

// Optional integrations: warn so a missing key is obvious in the logs
const optional = {
    CLOUDINARY_CLOUD_NAME: config.cloudinary.cloudName,
    CLOUDINARY_API_KEY: config.cloudinary.apiKey,
    CLOUDINARY_API_SECRET: config.cloudinary.apiSecret,
    KHALTI_API_URL: config.khalti.apiUrl,
    KHALTI_SECRET_KEY: config.khalti.secretKey,
    KHALTI_RETURN_URL: config.khalti.returnUrl,
    RESEND_EMAIL_API_KEY: config.resendEmailApiKey,
};

if (config.env !== "test") {
    for (const [name, value] of Object.entries(optional)) {
        if (!value) console.warn(`[config] ${name} is not set; the related feature will not work.`);
    }
}

export default config;
