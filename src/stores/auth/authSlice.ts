import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type User from "../../models/user";
import {
  deleteAccount,
  fetchUser,
  loginUser,
  registerUser,
  sendVerificationCode,
  updateProfile,
  updateProfileImage,
  verifyEmailCode,
  sendWhatsAppVerification,
  verifyWhatsAppCode,
} from "./authActions";

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  emailVerificationRequired: boolean;
  isVerificationLoading: boolean;
  verificationError: string | null;
  lastCodeSentAt: Date | null;
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("token"),
  isLoading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem("token"),
  emailVerificationRequired: false,
  isVerificationLoading: false,
  verificationError: null,
  lastCodeSentAt: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.access_token;
        state.isAuthenticated = true;
        state.error = null;
        state.emailVerificationRequired = action.payload.email_verification_required || false;
        localStorage.setItem("token", action.payload.access_token);
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.access_token;
        state.isAuthenticated = true;
        state.error = null;
        state.emailVerificationRequired = action.payload.email_verification_required || false;
        localStorage.setItem("token", action.payload.access_token);
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.emailVerificationRequired = action.payload.email_verification_required;
        state.error = null;
      })
      .addCase(fetchUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUser.rejected, (state) => {
        localStorage.removeItem("token");
        state.token = null;
        state.isLoading = false;
      })
      .addCase(deleteAccount.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteAccount.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProfileImage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfileImage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = {
          ...state.user,
          profile_image_path: action.payload.profile_image_path,
        } as User;
        state.error = null;
      })
      .addCase(updateProfileImage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(sendVerificationCode.pending, (state) => {
        state.isVerificationLoading = true;
        state.verificationError = null;
      })
      .addCase(sendVerificationCode.fulfilled, (state) => {
        state.isVerificationLoading = false;
        state.lastCodeSentAt = new Date();
        state.verificationError = null;
      })
      .addCase(sendVerificationCode.rejected, (state, action) => {
        state.isVerificationLoading = false;
        state.verificationError = action.payload as string;
      })
      .addCase(verifyEmailCode.pending, (state) => {
        state.isVerificationLoading = true;
        state.verificationError = null;
      })
      .addCase(verifyEmailCode.fulfilled, (state) => {
        state.isVerificationLoading = false;
        state.emailVerificationRequired = false;
        state.verificationError = null;
        if (state.user) {
          state.user.email_verified_at = new Date().toISOString();
        }
      })
      .addCase(verifyEmailCode.rejected, (state, action) => {
        state.isVerificationLoading = false;
        state.verificationError = action.payload as string;
      })
      .addCase(sendWhatsAppVerification.pending, (state) => {
        state.isVerificationLoading = true;
        state.verificationError = null;
      })
      .addCase(sendWhatsAppVerification.fulfilled, (state) => {
        state.isVerificationLoading = false;
        state.verificationError = null;
      })
      .addCase(sendWhatsAppVerification.rejected, (state, action) => {
        state.isVerificationLoading = false;
        state.verificationError = action.payload as string;
      })
      .addCase(verifyWhatsAppCode.pending, (state) => {
        state.isVerificationLoading = true;
        state.verificationError = null;
      })
      .addCase(verifyWhatsAppCode.fulfilled, (state, action) => {
        state.isVerificationLoading = false;
        state.verificationError = null;
        if (state.user) {
          state.user.whatsapp_verified = true;
          state.user.whatsapp_verified_at = new Date().toISOString();
        }
      })
      .addCase(verifyWhatsAppCode.rejected, (state, action) => {
        state.isVerificationLoading = false;
        state.verificationError = action.payload as string;
      });
  },
});

export const { logout, setUser } = authSlice.actions;
export default authSlice.reducer;
