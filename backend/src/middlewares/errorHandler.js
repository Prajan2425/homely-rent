export const notFound = (req, res) => {
    res.status(404).json({ message: "Route not found" });
};

// Express 5 forwards rejected promises from async handlers here automatically.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
    if (res.headersSent) return next(err);

    let status = err.status || err.statusCode;
    let message = err.message;

    if (err.name === "CastError") {
        status = 400;
        message = `Invalid ${err.path || "id"}.`;
    } else if (err.name === "ValidationError" && err.errors) {
        status = 400;
        message = Object.values(err.errors).map((e) => e.message).join(", ");
    } else if (err.code === 11000) {
        status = 409;
        message = `${Object.keys(err.keyPattern || {}).join(", ") || "Value"} already exists.`;
    } else if (err.name === "MulterError") {
        status = 400;
    } else if (err.type === "entity.parse.failed") {
        status = 400;
        message = "Invalid JSON body.";
    }

    // Anything we did not explicitly classify is an unexpected error: log it, hide the details.
    if (!status) {
        console.error(`Unhandled error on ${req.method} ${req.originalUrl.split("?")[0]}:`, err);
        status = 500;
        message = "Internal server error.";
    }

    res.status(status).json({ message });
};
