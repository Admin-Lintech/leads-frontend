import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ToastState {
  message: string | null;
  severity: "success" | "error" | "info" | "warning";
  isOpen: boolean;
}

const initialState: ToastState = {
  message: null,
  severity: "success",
  isOpen: false,
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (
      state,
      action: PayloadAction<{ message: string; severity?: ToastState["severity"] }>
    ) => {
      state.message = action.payload.message;
      state.severity = action.payload.severity || "success";
      state.isOpen = true;
    },
    hideToast: (state) => {
      state.isOpen = false;
      setTimeout(() => {
        state.message = null;
      }, 500);
    },
  },
  extraReducers: (builder) => {},
});

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
