import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FreelancerTypeState, FreelancerType, FreelancerTypePaginatedResponse } from "./types";

const initialState: FreelancerTypeState = {
  freelancerTypes: [],
  loading: false,
  error: null,
  pagination: {
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0,
  },
};

const freelancerTypeSlice = createSlice({
  name: "freelancerType",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setFreelancerTypes: (state, action: PayloadAction<FreelancerTypePaginatedResponse>) => {
      state.freelancerTypes = action.payload.data;
      state.pagination = {
        current_page: action.payload.current_page,
        last_page: action.payload.last_page,
        per_page: action.payload.per_page,
        total: action.payload.total,
      };
      state.loading = false;
      state.error = null;
    },
    addFreelancerType: (state, action: PayloadAction<FreelancerType>) => {
      state.freelancerTypes.unshift(action.payload);
      state.pagination.total += 1;
    },
    updateFreelancerType: (state, action: PayloadAction<FreelancerType>) => {
      const index = state.freelancerTypes.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state.freelancerTypes[index] = action.payload;
      }
    },
    removeFreelancerType: (state, action: PayloadAction<number>) => {
      state.freelancerTypes = state.freelancerTypes.filter((item) => item.id !== action.payload);
      state.pagination.total -= 1;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setFreelancerTypes,
  addFreelancerType,
  updateFreelancerType,
  removeFreelancerType,
  clearError,
} = freelancerTypeSlice.actions;

export default freelancerTypeSlice.reducer;