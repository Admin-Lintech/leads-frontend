import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export enum ToastSeverity {
  Success = "success",
  Error = "error",
  Info = "info",
  Warning = "warning",
}

export interface ToastState {
  message: string | null;
  severity: ToastSeverity;
  isOpen: boolean;
}

const initialState: ToastState = {
  message: null,
  severity: ToastSeverity.Success,
  isOpen: false,
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (
      state: ToastState,
      action: PayloadAction<{ message: string; severity?: ToastState["severity"] }>
    ) => {
      state.message = action.payload.message;
      state.severity = action.payload.severity || ToastSeverity.Success;
      state.isOpen = true;
    },
    hideToast: (state: ToastState) => {
      state.isOpen = false;
      state.message = null;
    },
  },
  extraReducers: (builder) => {},
});

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
