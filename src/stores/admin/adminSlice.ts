import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type Admin from "../../models/admin";
import { fetchAdmin, loginAdmin } from "./adminActions";

export interface AdminState {
  admin: Admin | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: AdminState = {
  admin: null,
  token: localStorage.getItem("token"),
  isLoading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem("token"),
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    logout: (state) => {
      state.admin = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    },
    setAdmin: (state, action: PayloadAction<Admin>) => {
      state.admin = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.admin = action.payload.admin;
        state.token = action.payload.access_token;
        state.isAuthenticated = true;
        state.error = null;
        localStorage.setItem("token", action.payload.access_token);
      })
      .addCase(loginAdmin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.admin = action.payload.admin;
        state.error = null;
      })
      .addCase(fetchAdmin.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAdmin.rejected, (state) => {
        localStorage.removeItem("token");
        state.token = null;
        state.isLoading = false;
      });
  },
});

export const { logout, setAdmin } = adminSlice.actions;
export default adminSlice.reducer;
