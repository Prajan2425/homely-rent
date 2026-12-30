# Homely API

Node.js, Express 5, MongoDB (Mongoose), Socket.io, Khalti, Cloudinary, Resend.

## Run
    npm install
    cp .env.example .env     # set MONGODB_URL and JWT_SECRET at least
    npm run seed:admin       # needs ADMIN_EMAIL and ADMIN_PASSWORD
    npm run dev              # http://localhost:5000
    npm test

## Layout
routes -> controllers -> services -> models. Validation schemas are in `src/libs/schemas`.

## Endpoints (prefix /api)
| Area | Routes |
|---|---|
| Auth | POST /auth/register, login, logout, forgot-password, reset-password |
| Me | GET, PATCH /users/me; POST me/id-document; GET me/dashboard, me/saved, me/notifications; PUT, DELETE me/saved/:id; PATCH me/notifications/read |
| Admin | GET /users; GET /users/:id/id-document; PATCH /users/:id/verification, /users/:id/active |
| Properties | GET, POST /properties; GET /properties/mine; GET, PATCH, DELETE /properties/:id; POST /properties/:id/watch |
| Technicians | GET /technicians; GET, PUT /technicians/me |
| Transport | GET /transport/vehicles; GET, POST /transport/fleet; PATCH, DELETE /transport/fleet/:id; GET, POST /transport/drivers; DELETE /transport/drivers/:id |
| Bookings | GET, POST /bookings (`?as=provider` for received); GET /bookings/:id; PATCH /bookings/:id/status, /:id/driver; POST /:id/confirm-move-in |
| Payments | GET /payments; POST /payments/khalti/initiate, /khalti/verify |
| Chat | GET, POST /chats; GET, POST /chats/:id/messages |
| Roommates | GET, PUT /roommates/me; GET /roommates/matches |
| Blog | GET /posts, /posts/:slug; POST, PATCH, DELETE /posts (admin) |

Property search parameters: location, type, sharing, stayType, facilities (comma separated), min, max, sort, limit, offset.

## Rules
- Roles: TENANT, OWNER, TECHNICIAN, MOVER, ADMIN. ADMIN is created only by the seed script.
- Owners, technicians and movers need admin verification before they appear or publish.
- Booking: request, provider accepts, customer pays. Property bookings charge one month's rent.
- Time slots: 09:00-11:00, 11:00-13:00, 14:00-16:00, 16:00-18:00.

## Limits
- Payments are recorded, not held in escrow. Payouts and refunds are manual.
- Socket.io needs a long-running server (Render, Railway, a VPS). On Vercel the REST API can run, but live chat will not.
- Khalti redirects to KHALTI_RETURN_URL with `pidx`; that page must call /payments/khalti/verify.

## Redux (frontend)
Copy `frontend-redux/` into the Next.js app, then:

    npm install @reduxjs/toolkit react-redux socket.io-client

Wrap the root layout in `<StoreProvider>` and set NEXT_PUBLIC_API_URL.
