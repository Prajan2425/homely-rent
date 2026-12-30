// RTK Query: server data, caching and refetching.
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const q = (url, tag) => ({ query: url, providesTags: [tag] });
const m = (method, url, tags) => ({
    query: (arg = {}) => {
        const { id, body } = arg.id || arg.body ? arg : { body: arg };
        return { url: typeof url === "function" ? url(id) : url, method, body: method === "DELETE" ? undefined : body };
    },
    invalidatesTags: (result, error) => (error ? [] : tags),
});

export const homelyApi = createApi({
    reducerPath: "homelyApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${API_URL}/api`, credentials: "include" }),
    tagTypes: ["Me", "Property", "Technician", "Vehicle", "Driver", "Booking", "Payment", "Chat", "Roommate", "Post", "Notification", "User"],
    endpoints: (b) => ({
        // auth and profile. Pass { body: FormData } when sending files.
        register: b.mutation(m("POST", "/auth/register", ["Me"])),
        login: b.mutation(m("POST", "/auth/login", ["Me"])),
        logout: b.mutation(m("POST", "/auth/logout", [])),
        forgotPassword: b.mutation(m("POST", "/auth/forgot-password", [])),
        resetPassword: b.mutation(m("POST", "/auth/reset-password", [])),
        getMe: b.query(q(() => "/users/me", "Me")),
        updateMe: b.mutation(m("PATCH", "/users/me", ["Me"])),
        submitId: b.mutation(m("POST", "/users/me/id-document", ["Me"])),
        getDashboard: b.query(q(() => "/users/me/dashboard", "Me")),
        getSaved: b.query(q(() => "/users/me/saved", "Property")),
        saveProperty: b.mutation(m("PUT", (id) => `/users/me/saved/${id}`, ["Property", "Me"])),
        unsaveProperty: b.mutation(m("DELETE", (id) => `/users/me/saved/${id}`, ["Property", "Me"])),
        getNotifications: b.query(q(() => "/users/me/notifications", "Notification")),
        readNotifications: b.mutation(m("PATCH", "/users/me/notifications/read", ["Notification", "Me"])),

        searchProperties: b.query(q((params) => ({ url: "/properties", params }), "Property")),
        getProperty: b.query(q((id) => `/properties/${id}`, "Property")),
        getMyProperties: b.query(q(() => "/properties/mine", "Property")),
        createProperty: b.mutation(m("POST", "/properties", ["Property", "Me"])),
        updateProperty: b.mutation(m("PATCH", (id) => `/properties/${id}`, ["Property", "Me"])),
        deleteProperty: b.mutation(m("DELETE", (id) => `/properties/${id}`, ["Property", "Me"])),
        watchProperty: b.mutation(m("POST", (id) => `/properties/${id}/watch`, [])),

        getTechnicians: b.query(q((params) => ({ url: "/technicians", params }), "Technician")),
        getMyTechnicianProfile: b.query(q(() => "/technicians/me", "Technician")),
        saveTechnicianProfile: b.mutation(m("PUT", "/technicians/me", ["Technician"])),
        getVehicles: b.query(q((params) => ({ url: "/transport/vehicles", params }), "Vehicle")),
        getFleet: b.query(q(() => "/transport/fleet", "Vehicle")),
        addVehicle: b.mutation(m("POST", "/transport/fleet", ["Vehicle", "Me"])),
        updateVehicle: b.mutation(m("PATCH", (id) => `/transport/fleet/${id}`, ["Vehicle"])),
        deleteVehicle: b.mutation(m("DELETE", (id) => `/transport/fleet/${id}`, ["Vehicle", "Me"])),
        getDrivers: b.query(q(() => "/transport/drivers", "Driver")),
        addDriver: b.mutation(m("POST", "/transport/drivers", ["Driver", "Me"])),
        deleteDriver: b.mutation(m("DELETE", (id) => `/transport/drivers/${id}`, ["Driver", "Vehicle", "Me"])),

        getBookings: b.query(q((params) => ({ url: "/bookings", params }), "Booking")),
        getBooking: b.query(q((id) => `/bookings/${id}`, "Booking")),
        createBooking: b.mutation(m("POST", "/bookings", ["Booking", "Me"])),
        setBookingStatus: b.mutation(m("PATCH", (id) => `/bookings/${id}/status`, ["Booking", "Property", "Me"])),
        confirmMoveIn: b.mutation(m("POST", (id) => `/bookings/${id}/confirm-move-in`, ["Booking", "Property"])),
        assignDriver: b.mutation(m("PATCH", (id) => `/bookings/${id}/driver`, ["Booking"])),
        getPayments: b.query(q(() => "/payments", "Payment")),
        startPayment: b.mutation(m("POST", "/payments/khalti/initiate", ["Payment"])),
        verifyPayment: b.mutation(m("POST", "/payments/khalti/verify", ["Payment", "Booking"])),

        getConversations: b.query(q(() => "/chats", "Chat")),
        startConversation: b.mutation(m("POST", "/chats", ["Chat"])),
        getMessages: b.query(q((id) => `/chats/${id}/messages`, "Chat")),
        sendMessage: b.mutation(m("POST", (id) => `/chats/${id}/messages`, ["Chat"])),
        getRoommateProfile: b.query(q(() => "/roommates/me", "Roommate")),
        saveRoommateProfile: b.mutation(m("PUT", "/roommates/me", ["Roommate"])),
        getMatches: b.query(q(() => "/roommates/matches", "Roommate")),
        getPosts: b.query(q((params) => ({ url: "/posts", params }), "Post")),
        getPost: b.query(q((slug) => `/posts/${slug}`, "Post")),
        createPost: b.mutation(m("POST", "/posts", ["Post"])),
        updatePost: b.mutation(m("PATCH", (id) => `/posts/${id}`, ["Post"])),
        deletePost: b.mutation(m("DELETE", (id) => `/posts/${id}`, ["Post"])),

        getUsers: b.query(q((params) => ({ url: "/users", params }), "User")),
        getIdDocument: b.query(q((id) => `/users/${id}/id-document`, "User")),
        reviewUser: b.mutation(m("PATCH", (id) => `/users/${id}/verification`, ["User"])),
        setUserActive: b.mutation(m("PATCH", (id) => `/users/${id}/active`, ["User"])),
    }),
});
