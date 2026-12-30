import { io } from "socket.io-client";
import { API_URL, homelyApi } from "./api/homelyApi";

// Call once after login; run the returned function on logout.
export const connectSocket = (dispatch) => {
    const socket = io(API_URL, { withCredentials: true });
    socket.on("message", () => dispatch(homelyApi.util.invalidateTags(["Chat", "Me"])));
    socket.on("notification", () => dispatch(homelyApi.util.invalidateTags(["Notification", "Booking", "Me"])));
    return () => socket.disconnect();
};
