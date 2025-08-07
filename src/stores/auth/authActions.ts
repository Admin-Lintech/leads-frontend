import { createAsyncThunk } from "@reduxjs/toolkit";
import type { LoginCredentials, RegisterCredentials } from "./authInterfaces";
import apiClient from "../../api/api";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/auth/login", credentials);

      const data = response.data;

      localStorage.setItem("token", data.access_token);

      return data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data);
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (credentials: RegisterCredentials, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/auth/register", credentials);

      const data = response.data;

      localStorage.setItem("token", data.access_token);

      return data;
    } catch (error) {
      return rejectWithValue("Erro de conexão");
    }
  }
);
