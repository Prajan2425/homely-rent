// Validates req.body and replaces it with the parsed result,
// so unknown fields are stripped before they reach the controllers.
const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body ?? {});

    if (!result.success) {
        return res.status(400).json({
            message: "Validation error",
            errors: result.error.issues,
        });
    }

    req.body = result.data;
    next();
};

export default validate;
