import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { cardPayment, checkPaymentStatus, checkUserBalance, pixPayment } from "./buyConnectionsActions";

export interface BuyConnectionsState {
  connections: number;
  showReviewModal: boolean;
  showSuccessModal: boolean;
  pixQrCode?: string;
  isProcessingPayment: boolean;
  paymentStatus?: 'pending' | 'paid' | 'canceled' | 'refunded';
  isPolling: boolean;
  initialBalance?: number;
  currentBalance?: number;
}

const initialState: BuyConnectionsState = {
  connections: 0,
  showReviewModal: false,
  showSuccessModal: false,
  pixQrCode: undefined,
  isProcessingPayment: false,
  paymentStatus: undefined,
  isPolling: false,
  initialBalance: undefined,
  currentBalance: undefined,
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
    setPaymentStatus(state, action: PayloadAction<'pending' | 'paid' | 'canceled' | 'refunded'>) {
      state.paymentStatus = action.payload;
    },
    setIsPolling(state, action: PayloadAction<boolean>) {
      state.isPolling = action.payload;
    },
    setInitialBalance(state, action: PayloadAction<number>) {
      state.initialBalance = action.payload;
    },
    setCurrentBalance(state, action: PayloadAction<number>) {
      state.currentBalance = action.payload;
    },
    resetPaymentState(state) {
      state.pixQrCode = undefined;
      state.paymentStatus = undefined;
      state.isPolling = false;
      state.isProcessingPayment = false;
      state.initialBalance = undefined;
      state.currentBalance = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(pixPayment.fulfilled, (state, action) => {
        state.pixQrCode = action.payload.qr_code;
        state.paymentStatus = 'pending';
        state.isProcessingPayment = false;
      })
      .addCase(pixPayment.rejected, (state) => {
        state.pixQrCode = undefined;
        state.paymentStatus = undefined;
        state.isProcessingPayment = false;
      })
      .addCase(cardPayment.fulfilled, (state) => {
        state.showSuccessModal = true;
        state.showReviewModal = false;
        state.isProcessingPayment = false;
      })
      .addCase(cardPayment.rejected, (state) => {
        state.showReviewModal = false;
        state.isProcessingPayment = false;
      })
      .addCase(checkPaymentStatus.fulfilled, (state, action) => {
        state.paymentStatus = action.payload.status as 'pending' | 'paid' | 'canceled' | 'refunded';
        state.currentBalance = action.payload.current_balance;
        if (action.payload.final) {
          state.isPolling = false;
          if (action.payload.status === 'paid') {
            state.showSuccessModal = true;
          }
        }
      })
      .addCase(checkUserBalance.fulfilled, (state, action) => {
        state.currentBalance = action.payload.credits || action.payload.balance || 0;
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
  setPaymentStatus,
  setIsPolling,
  setInitialBalance,
  setCurrentBalance,
  resetPaymentState,
} = buyConnectionsSlice.actions;
export default buyConnectionsSlice.reducer;
