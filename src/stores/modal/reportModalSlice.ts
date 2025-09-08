import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ReportModalState {
  isOpen: boolean;
  targetJobId: number | null;
  targetUserId: number | null;
  isSubmitting: boolean;
}

const initialState: ReportModalState = {
  isOpen: false,
  targetJobId: null,
  targetUserId: null,
  isSubmitting: false,
};

const reportModalSlice = createSlice({
  name: "reportModal",
  initialState,
  reducers: {
    openReportModal: (state, action: PayloadAction<{ jobId?: number; userId?: number }>) => {
      state.isOpen = true;
      state.targetJobId = action.payload.jobId || null;
      state.targetUserId = action.payload.userId || null;
    },
    closeReportModal: (state) => {
      state.isOpen = false;
      state.targetJobId = null;
      state.targetUserId = null;
      state.isSubmitting = false;
    },
    setReportModalSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
  },
});

export const { 
  openReportModal, 
  closeReportModal, 
  setReportModalSubmitting 
} = reportModalSlice.actions;

export default reportModalSlice.reducer;
