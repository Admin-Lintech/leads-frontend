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


export const fetchUser = createAsyncThunk(
  "auth/me",
  async (_, { rejectWithValue }) => {
    try {
      // localStorage.setItem("token", 'dsdfdfd');
      const response = await apiClient.get("/auth/me");

      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Erro ao buscar usuário");
    }
  }
);

export const deleteAccount = createAsyncThunk(
  "auth/deleteAccount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete("/users");
      
      // Remove token do localStorage após deletar a conta
      localStorage.removeItem("token");
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Erro ao deletar conta");
    }
  }
);
