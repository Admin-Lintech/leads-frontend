import apiClient from "@/api/api";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { setConnections } from "./freelancer/connections/buyConnections/buyConnections";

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
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchSettings.fulfilled, (state, action: PayloadAction<SettingResponse>) => {
      state.creditPrice = +action.payload.credit_price;
      state.minCreditValue = +action.payload.min_credit_value;
      state.maxCreditValue = +action.payload.max_credit_value;
    });
  },
});

export const fetchSettings = createAsyncThunk("settings/fetchSettings", async (_, { dispatch }) => {
  const response = await apiClient.get("/settings");
  dispatch(setConnections(parseInt(response.data.min_credit_value)));
  return response.data;
});

interface SettingResponse {
  credit_price: string;
  min_credit_value: string;
  max_credit_value: string;
}

export default settingsSlice.reducer;
