// HTTP and unit tests that need no database.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";

process.env.NODE_ENV = "test";
process.env.MONGODB_URL = "mongodb://127.0.0.1:27017/test";
process.env.JWT_SECRET = "test-secret-test-secret-test-secret-123";

const { default: app } = await import("../src/server.js");
const s = await import("../src/libs/schemas/index.js");
const { matchScore } = await import("../src/utils/matching.js");

let server, base;
before(() => { server = app.listen(0); base = `http://127.0.0.1:${server.address().port}`; });
after(() => server.close());

test("unknown route returns 404", async () => {
    assert.equal((await fetch(`${base}/nope`)).status, 404);
});

test("protected routes reject anonymous users", async () => {
    for (const path of ["/api/bookings", "/api/users/me", "/api/chats", "/api/payments", "/api/transport/fleet"]) {
        assert.equal((await fetch(base + path)).status, 401, path);
    }
});

test("nobody can register as ADMIN", () => {
    const body = { name: "Jane Doe", email: "a@b.com", phone: "9800000000", password: "Passw0rd!", role: "ADMIN" };
    assert.equal(s.register.safeParse(body).success, false);
});

test("client cannot set a booking price", () => {
    const parsed = s.booking.parse({ type: "PROPERTY", propertyId: "a".repeat(24), date: "2027-01-05", durationMonths: 6, amount: 1 });
    assert.equal(parsed.amount, undefined);
});

test("roommate scoring", () => {
    const a = { city: "pokhara", areas: ["lakeside"], budgetMin: 5000, budgetMax: 10000, gender: "MALE", preferredGender: "ANY", smoker: false, hasPets: false, sleepSchedule: "EARLY", cleanliness: 3 };
    assert.equal(matchScore(a, { ...a }), 100);
    assert.equal(matchScore(a, { ...a, city: "dharan" }), 0);
    assert.equal(matchScore(a, { ...a, budgetMin: 20000, budgetMax: 30000 }), 0);
});
