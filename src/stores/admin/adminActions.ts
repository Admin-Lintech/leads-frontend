import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/api";
import type Admin from "../../models/admin";

interface AdminLoginCredentials {
  email: string;
  password: string;
}

interface AdminLoginResponse {
  access_token: string;
  token_type: string;
  admin: Admin;
}

export const loginAdmin = createAsyncThunk<
  AdminLoginResponse,
  AdminLoginCredentials,
  { rejectValue: string }
>("admin/login", async (credentials, { rejectWithValue }) => {
  try {
    const response = await apiClient.post("/auth/admin/login", credentials);
    return response.data;
  } catch (error: any) {
    if (error.response?.data?.message) {
      return rejectWithValue(error.response.data.message);
    }
    return rejectWithValue("Erro ao fazer login");
  }
});

export const fetchAdmin = createAsyncThunk<
  { admin: Admin },
  void,
  { rejectValue: string }
>("admin/fetchAdmin", async (_, { rejectWithValue }) => {
  try {
    const response = await apiClient.get("/auth/me");
    return { admin: response.data };
  } catch (error: any) {
    return rejectWithValue("Erro ao buscar dados do admin");
  }
});
