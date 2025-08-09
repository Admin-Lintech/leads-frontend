import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { cardPayment, pixPayment } from "./buyConnectionsActions";

export interface BuyConnectionsState {
  connections: number;
  showReviewModal: boolean;
  showSuccessModal: boolean;
  pixQrCode?: string;
  isProcessingPayment: boolean;
}

const initialState: BuyConnectionsState = {
  connections: 0,
  showReviewModal: false,
  showSuccessModal: false,
  pixQrCode: undefined,
  isProcessingPayment: false,
};

const buyConnectionsSlice = createSlice({
  name: "buyConnections",
  initialState,
  reducers: {
    setConnections(state, action: PayloadAction<number>) {
      state.connections = action.payload;
    },
    showReviewModal(state) {
      state.showReviewModal = true;
    },
    hideReviewModal(state) {
      state.showReviewModal = false;
    },
    showSuccessModal(state) {
      state.showSuccessModal = true;
    },
    hideSuccessModal(state) {
      state.showSuccessModal = false;
    },
    setIsProcessingPayment(state, action: PayloadAction<boolean>) {
      state.isProcessingPayment = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(pixPayment.fulfilled, (state, action) => {
        state.pixQrCode = action.payload.qr_code;
        state.isProcessingPayment = false;
      })
      .addCase(pixPayment.rejected, (state, action) => {
        state.pixQrCode = undefined;
        state.isProcessingPayment = false;
      })
      .addCase(cardPayment.fulfilled, (state, action) => {
        state.showSuccessModal = true;
        state.showReviewModal = false;
        state.isProcessingPayment = false;
      })
      .addCase(cardPayment.rejected, (state, action) => {
        state.showReviewModal = false;
        state.isProcessingPayment = false;
      });
  },
});

export const {
  setConnections,
  showReviewModal,
  hideReviewModal,
  setIsProcessingPayment,
  showSuccessModal,
  hideSuccessModal,
} = buyConnectionsSlice.actions;
export default buyConnectionsSlice.reducer;
