import apiClient from "@/api/api";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface SettingState {
  creditPrice: number;
  minCreditValue: number;
  maxCreditValue: number;
}

const initialState: SettingState = {
  creditPrice: 100,
  minCreditValue: 10,
  maxCreditValue: 1000,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setSettings(state, action: PayloadAction<SettingState>) {
      state.creditPrice = action.payload.creditPrice;
      state.minCreditValue = action.payload.minCreditValue;
      state.maxCreditValue = action.payload.maxCreditValue;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchSettings.fulfilled, (state, action: PayloadAction<SettingResponse>) => {
      state.creditPrice = parseInt(action.payload.credit_price, 10);
      state.minCreditValue = parseInt(action.payload.min_credit_value, 10);
      state.maxCreditValue = parseInt(action.payload.max_credit_value, 10);
    });
  },
});

export const { setSettings } = settingsSlice.actions;

export const fetchSettings = createAsyncThunk("settings/fetchSettings", async () => {
  const response = await apiClient.get("/settings");
  return response.data as SettingResponse;
});

interface SettingResponse {
  credit_price: string;
  min_credit_value: string;
  max_credit_value: string;
}

export default settingsSlice.reducer;
