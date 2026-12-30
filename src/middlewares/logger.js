const logger = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        // Query strings are dropped on purpose: they can carry sensitive values.
        const path = req.originalUrl.split("?")[0];
        console.log(`${req.method} ${path} ${res.statusCode} ${Date.now() - start}ms`);
    });

    next();
};

export default logger;
