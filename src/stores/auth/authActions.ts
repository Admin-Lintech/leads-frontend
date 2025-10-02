import type {
  LoginCredentials,
  RegisterCredentials,
  ForgotPasswordCredentials,
  UpdateProfileData,
} from "./authInterfaces";
import apiClient from "../../api/api";
import { logout } from "./authSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (credentials: ForgotPasswordCredentials, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/auth/forgot-password", credentials);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Erro ao enviar email de recuperação");
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/auth/login", credentials);

      const data = response.data;

      localStorage.setItem("token", data.access_token);

      return data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro desconhecido"
      });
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
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro de conexão"
      });
    }
  }
);

export const fetchUser = createAsyncThunk("auth/me", async (_, { rejectWithValue, dispatch }) => {
  try {
    // localStorage.setItem("token", 'dsdfdfd');
    const response = await apiClient.get("/auth/me");

    const user = response.data;
    const emailVerificationRequired = !user.email_verified_at;

    return {
      user,
      email_verification_required: emailVerificationRequired,
    };
  } catch (error: any) {
    dispatch(logout());
    return rejectWithValue({
      status: error?.response?.status,
      data: error?.response?.data,
      message: error?.message || "Erro ao buscar usuário"
    });
  }
});

export const deleteAccount = createAsyncThunk(
  "auth/deleteAccount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete("/users");

      localStorage.removeItem("token");

      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro ao deletar conta"
      });
    }
  }
);

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (profileData: UpdateProfileData, { rejectWithValue }) => {
    try {
      const response = await apiClient.put("/users", profileData);

      return response.data.data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro ao atualizar perfil"
      });
    }
  }
);

export const updateProfileImage = createAsyncThunk(
  "auth/updateProfileImage",
  async (profileData: { image: File | null }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      if (profileData.image) {
        formData.append("image", profileData.image);
      }

      const response = await apiClient.post("/users/profile-image", formData);

      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro ao atualizar perfil"
      });
    }
  }
);

export const sendVerificationCode = createAsyncThunk(
  "auth/sendVerificationCode",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("auth/send-confirmation-code");
      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro ao enviar código"
      });
    }
  }
);

export const verifyEmailCode = createAsyncThunk(
  "auth/verifyEmailCode",
  async (code: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("auth/validate-confirmation-code", { code });
      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro ao verificar código"
      });
    }
  }
);

export const sendWhatsAppVerification = createAsyncThunk(
  "auth/sendWhatsAppVerification",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/users/whatsapp/send-verification");
      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro ao enviar código de verificação"
      });
    }
  }
);

export const verifyWhatsAppCode = createAsyncThunk(
  "auth/verifyWhatsAppCode",
  async (code: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/users/whatsapp/verify", { code });
      return response.data;
    } catch (error: any) {
      return rejectWithValue({
        status: error?.response?.status,
        data: error?.response?.data,
        message: error?.message || "Erro ao verificar código"
      });
    }
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (credentials: { email: string; token: string; password: string; password_confirmation: string }, { rejectWithValue }) => {
    try {
      const response = await apiClient.post("/auth/reset-password", credentials);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Erro ao redefinir senha");
    }
  }
);
