import { createSlice } from "@reduxjs/toolkit";

const initialState = { location: "", type: "", min: "", max: "", facilities: [], sharing: "", stayType: "", offset: 0 };

const filterSlice = createSlice({
    name: "filters",
    initialState,
    reducers: {
        setFilters: (state, { payload }) => ({ ...state, offset: 0, ...payload }),
        resetFilters: () => initialState,
    },
});

export const { setFilters, resetFilters } = filterSlice.actions;

// Drops empty values so they are not sent in the query string.
export const toQuery = (filters) =>
    Object.fromEntries(
        Object.entries(filters)
            .map(([k, v]) => [k, Array.isArray(v) ? v.join(",") : v])
            .filter(([, v]) => v !== ""),
    );

export default filterSlice.reducer;
