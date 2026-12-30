import { HttpError } from "./httpError.js";

export const asString = (value) => (typeof value === "string" ? value : undefined);

export const escapeRegex = (value) =>
    String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const parsePagination = (query = {}, { defaultLimit = 10, maxLimit = 100 } = {}) => {
    const limit = Number.parseInt(query.limit, 10);
    const offset = Number.parseInt(query.offset, 10);

    return {
        limit: Number.isInteger(limit) && limit > 0 ? Math.min(limit, maxLimit) : defaultLimit,
        offset: Number.isInteger(offset) && offset > 0 ? offset : 0,
    };
};

// Accepts a JSON string like {"price":-1}; only whitelisted fields with 1/-1 are kept.
export const parseSort = (raw, allowedFields, fallback = { _id: -1 }) => {
    if (!raw) return fallback;

    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch {
        throw new HttpError(400, "Invalid sort parameter.");
    }

    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new HttpError(400, "Invalid sort parameter.");
    }

    const sort = {};
    for (const [field, direction] of Object.entries(parsed)) {
        if (allowedFields.includes(field) && [1, -1].includes(Number(direction))) {
            sort[field] = Number(direction);
        }
    }

    return Object.keys(sort).length ? sort : fallback;
};
