import z from "zod";
import * as C from "../../constants/index.js";

const text = (max = 200) => z.string().trim().min(1).max(max);
export const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");
const email = z.string().trim().toLowerCase().pipe(z.email());
const phone = z.string().trim().regex(/^\+?[\d\s-]{7,20}$/, "Invalid phone").transform((v) => v.replace(/[\s-]/g, ""));
const password = z.string().min(8).max(72).regex(/[A-Za-z]/, "Needs a letter").regex(/\d/, "Needs a number");
const money = z.coerce.number().positive().max(10_000_000);
const date = z.iso.date();
const slot = z.enum(C.TIME_SLOTS);
const bool = z.preprocess((v) => (v === "true" ? true : v === "false" ? false : v), z.boolean());
// multipart sends one value as a string and several as an array
const many = (item) => z.preprocess((v) => (typeof v === "string" ? v.split(",").filter(Boolean) : v), z.array(item));

export const register = z.object({
    name: text(50).min(3), email, phone, password,
    role: z.enum(C.SIGNUP_ROLES).default("TENANT"),
    city: text().optional(),
});
export const login = z.object({ email, password: z.string().min(1).max(72) });
export const forgotPassword = z.object({ email });
export const resetPassword = z.object({ userId: objectId, token: z.string().min(10).max(200), password });
export const profile = z.object({ name: text(50).min(3), phone, city: text() }).partial();
export const review = z.object({ status: z.enum(["VERIFIED", "REJECTED"]), note: text(500).optional() });
export const setActive = z.object({ isActive: z.boolean() });

const propertyFields = {
    title: text(120), type: z.enum(C.PROPERTY_TYPES), city: text(), area: text(),
    address: text(300), lat: z.coerce.number().min(-90).max(90), lng: z.coerce.number().min(-180).max(180),
    rent: money, stayType: z.enum(C.STAY_TYPES), minStayMonths: z.coerce.number().int().min(1).max(60),
    sharing: z.enum(C.SHARING), facilities: many(z.enum(C.FACILITIES)), description: text(5000),
};
const optionalProperty = z.object(propertyFields).partial();
export const property = optionalProperty
    .required({ title: true, type: true, city: true, area: true, rent: true })
    .extend({ publish: bool.optional() });
export const propertyUpdate = optionalProperty.extend({ status: z.enum(["DRAFT", "AVAILABLE", "OCCUPIED", "HIDDEN"]).optional() });

export const technician = z.object({
    trade: z.enum(C.TRADES),
    areas: z.array(text()).max(20),
    services: z.array(z.object({ name: text(100), price: money })).min(1).max(30),
    schedule: z.array(z.object({
        day: z.number().int().min(0).max(6),
        from: z.string().regex(/^\d\d:\d\d$/), to: z.string().regex(/^\d\d:\d\d$/),
        off: z.boolean().default(false),
    })).max(7).default([]),
});
const vehicleFields = {
    type: z.enum(C.VEHICLE_TYPES), plateNumber: text(30), capacityKg: z.coerce.number().int().positive(),
    fare: money, driver: objectId.optional(),
};
export const vehicle = z.object(vehicleFields);
export const vehicleUpdate = z.object({ ...vehicleFields, isActive: z.boolean() }).partial();
export const driver = z.object({ name: text(80), phone, licenseNumber: text(50) });

// Prices are never accepted from the client.
export const booking = z.discriminatedUnion("type", [
    z.object({ type: z.literal("PROPERTY"), propertyId: objectId, date, durationMonths: z.number().int().min(1).max(60), notes: text(1000).optional() }),
    z.object({ type: z.literal("TECHNICIAN"), technicianId: objectId, serviceId: objectId, date, timeSlot: slot, address: text(300), notes: text(1000).optional() }),
    z.object({ type: z.literal("TRANSPORT"), vehicleId: objectId, date, timeSlot: slot, pickupAddress: text(300), dropoffAddress: text(300), notes: text(1000).optional() }),
]);
export const bookingStatus = z.object({ status: z.enum(["ACCEPTED", "REJECTED", "CANCELLED", "COMPLETED"]) });
export const assignDriver = z.object({ driverId: objectId });

export const initiatePayment = z.object({ bookingId: objectId });
export const verifyPayment = z.object({ pidx: text(100) });

export const conversation = z.object({ recipientId: objectId, propertyId: objectId.optional() });
export const message = z.object({ text: text(2000) });

export const roommate = z.object({
    city: text().toLowerCase(), areas: z.array(text()).max(10).default([]),
    budgetMin: money, budgetMax: money,
    gender: z.enum(["MALE", "FEMALE", "OTHER"]), preferredGender: z.enum(["MALE", "FEMALE", "ANY"]).default("ANY"),
    smoker: z.boolean().default(false), hasPets: z.boolean().default(false),
    sleepSchedule: z.enum(["EARLY", "LATE", "FLEXIBLE"]).default("FLEXIBLE"),
    cleanliness: z.number().int().min(1).max(5).default(3),
    occupation: text(100).optional(), bio: text(1000).optional(), isVisible: z.boolean().default(true),
}).refine((d) => d.budgetMin <= d.budgetMax, { message: "budgetMin cannot exceed budgetMax", path: ["budgetMin"] });

const postFields = { title: text(150), category: text(60), excerpt: text(400).optional(), content: text(50000), published: bool.optional() };
export const post = z.object(postFields);
export const postUpdate = z.object(postFields).partial();
