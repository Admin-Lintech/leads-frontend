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

export const cardPayment = createAsyncThunk(
  "buyConnections/cardPayment",
  async (cardData: CardFormData & { connections: number }, { dispatch, rejectWithValue }) => {
    dispatch(setIsProcessingPayment(true));

    try {
      const response = await apiClient.post("/payment/checkout", {
        credits: cardData.connections,
        method: "credit_card",
        card_number: cardData.cardNumber,
        card_holder_name: cardData.holderName,
        card_holder_document: cardData.holderDocument,
        card_cvc: cardData.cvv,
        card_expiry_year: cardData.expiryDate.split("/")[1],
        card_expiry_month: cardData.expiryDate.split("/")[0],
        installments: parseInt(cardData.installments, 10),
      });

      return response.data;
    } catch (error) {
      dispatch(
        showToast({
          message: "Erro ao processar o pagamento. Verifique os dados do cartão e tente novamente.",
          severity: ToastSeverity.Error,
        })
      );

      return rejectWithValue(null);
    }
  }
);
