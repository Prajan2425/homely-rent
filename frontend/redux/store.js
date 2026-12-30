import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { homelyApi } from "./api/homelyApi";
import auth from "./slices/authSlice";
import filters from "./slices/filterSlice";

const appReducer = combineReducers({ auth, filters, [homelyApi.reducerPath]: homelyApi.reducer });

// Logging out clears cached data so the next user cannot see it.
const rootReducer = (state, action) =>
    appReducer(homelyApi.endpoints.logout.matchFulfilled(action) ? undefined : state, action);

export const makeStore = () =>
    configureStore({
        reducer: rootReducer,
        middleware: (getDefault) => getDefault().concat(homelyApi.middleware),
    });
