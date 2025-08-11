import apiClient from "@/api/api";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface StatesState {
  states: string[];
  formattedStates: StateLocation[];
}

const initialState: StatesState = {
  states: [],
  formattedStates: [],
};

const statesSlice = createSlice({
  name: "states",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getStates.fulfilled, (state, action: PayloadAction<string[]>) => {
      state.states = action.payload;
      state.formattedStates = action.payload.map((state) => ({
        id: state
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, ""),
        label: state,
      }));
    });
  },
});

export interface StateLocation {
  id: string;
  label: string;
}

/**
 * Buscar todos os estados disponíveis na plataforma
 */
export const getStates = createAsyncThunk<string[]>("states/getStates", async () => {
  const response = await apiClient.get("/states");
  return response.data;
});

export default statesSlice.reducer;
