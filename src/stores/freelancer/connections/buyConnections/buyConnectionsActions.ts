import apiClient from "@/api/api";
import { showToast, ToastSeverity } from "@/stores/toast";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setIsProcessingPayment } from "./buyConnections";
import type { CardFormData } from "@/schemas/freelancer/connections/cardPayment";

export const pixPayment = createAsyncThunk(
  "buyConnections/generatePix",
  async (connections: number, { dispatch, rejectWithValue }) => {
    dispatch(setIsProcessingPayment(true));

    try {
      const response = await apiClient.post("/payment/checkout", {
        credits: connections,
        method: "pix",
      });

      return response.data;
    } catch (error) {
      dispatch(
        showToast({
          message: "Erro ao gerar o código PIX. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );

      return rejectWithValue(null);
    }
  }
);

export const checkUserBalance = createAsyncThunk(
  "buyConnections/checkUserBalance",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/auth/balance");
      return response.data;
    } catch (error) {
      return rejectWithValue(null);
    }
  }
);

export const cardPayment = createAsyncThunk(
  "buyConnections/cardPayment",
  async (cardData: CardFormData, { dispatch, rejectWithValue }) => {
    dispatch(setIsProcessingPayment(true));

    try {
      const response = await apiClient.post("/payment/checkout", {
        ...cardData,
        method: "credit_card",
      });

      return response.data;
    } catch (error) {
      dispatch(
        showToast({
          message: "Erro ao processar pagamento. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );

      return rejectWithValue(null);
    }
  }
);

export const checkPaymentStatus = createAsyncThunk(
  "buyConnections/checkPaymentStatus",
  async ({ expectedCredits, initialBalance }: { expectedCredits: number, initialBalance: number }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get("/auth/balance");
      const currentBalance = response.data.credits || response.data.balance || 0;
      
      // Verifica se os créditos foram adicionados
      const creditsAdded = currentBalance >= (initialBalance + expectedCredits);
      
      return {
        status: creditsAdded ? 'paid' : 'pending',
        final: creditsAdded,
        current_balance: currentBalance,
        credits_added: creditsAdded
      };
    } catch (error) {
      return rejectWithValue(null);
    }
  }
);
