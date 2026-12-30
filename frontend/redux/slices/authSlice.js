import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { homelyApi } from "../api/homelyApi";

const { login, register, logout, getMe, updateMe, submitId } = homelyApi.endpoints;

// The token stays in the httpOnly cookie; only the user object is kept here.
const authSlice = createSlice({
    name: "auth",
    initialState: { user: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addMatcher(isAnyOf(login.matchFulfilled, register.matchFulfilled), (state, { payload }) => { state.user = payload.user; })
            .addMatcher(isAnyOf(getMe.matchFulfilled, updateMe.matchFulfilled, submitId.matchFulfilled), (state, { payload }) => { state.user = payload; })
            .addMatcher(isAnyOf(logout.matchFulfilled, getMe.matchRejected), (state, action) => {
                if (!action.meta?.condition) state.user = null;
            });
    },
});

export default authSlice.reducer;
