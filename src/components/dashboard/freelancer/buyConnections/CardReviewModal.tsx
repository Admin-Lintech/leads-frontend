import type { CardFormData } from "@/schemas/freelancer/connections/cardPayment";
import { useAppDispatch, useAppSelector } from "@/stores";
import { cardPayment } from "@/stores/freelancer/connections/buyConnections/buyConnectionsActions";
import { hideReviewModal } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  Stack,
  CircularProgress,
} from "@mui/material";
import useSettings from "@/hooks/useSettings";
import { FaCreditCard } from "react-icons/fa";
import { useValidateCreditPurchase } from "@/hooks/useValidateCreditPurchase";

export default function CardReviewModal({ snapshot }: { snapshot: CardFormData | null }) {
  const dispatch = useAppDispatch();
  const { connections, showReviewModal, isProcessingPayment } = useAppSelector(
    (state) => state.buyConnections
  );
  const settings = useSettings();
  const validatePurchase = useValidateCreditPurchase();

  const connectionPrice = settings.creditPrice;
  const totalAmount = (connections * connectionPrice) / 100;
  const installmentValue = totalAmount / parseInt(snapshot?.installments || "1");

  const payWithCard = async () => {
    if (!snapshot) return;

    const isValid = await validatePurchase(connections);
    if (!isValid) {
      return;
    }

    dispatch(
      cardPayment({
        connections,
        ...snapshot,
        holderDocument: snapshot.holderDocument.replace(/\D/g, ""),
      })
    );
  };

  const handleClose = () => {
    if (!isProcessingPayment) {
      dispatch(hideReviewModal());
    }
  };

  const getCardBrand = (number: string) => {
    const firstDigit = number.charAt(0);
    if (firstDigit === "4") return "Visa";
    if (firstDigit === "5") return "Mastercard";
    if (firstDigit === "3") return "American Express";
    return "Cartão";
  };

  return (
    <Dialog
      open={!!showReviewModal}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          padding: "1rem",
          borderRadius: "20px",
        },
      }}
    >
      <DialogTitle sx={{ textAlign: "center", color: "primary.main", fontWeight: "bold" }}>
        Resumo da compra
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2}>
          {/* Conexões */}
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body1" color="textSecondary" fontWeight={"bold"}>
              Valor total das conexões
            </Typography>
            <Typography variant="body1" fontWeight="medium">
              {totalAmount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </Typography>
          </Box>

          <Divider />

          {/* Forma de Pagamento */}
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body1" color="textSecondary" fontWeight={"bold"}>
              Forma de pagamento
            </Typography>
            <Typography variant="body1" fontWeight="medium">
              Cartão de crédito
            </Typography>
          </Box>

          {/* Cartão */}
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body1" color="textSecondary" fontWeight={"bold"}>
              Cartão
            </Typography>
            <Typography variant="body1" fontWeight="medium">
              {snapshot && getCardBrand(snapshot?.cardNumber)} final{" "}
              {snapshot?.cardNumber.slice(-4)}
            </Typography>
          </Box>

          {/* Parcelas */}
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body1" color="textSecondary" fontWeight={"bold"}>
              Parcelas
            </Typography>
            <Typography variant="body1" fontWeight="medium">
              {snapshot?.installments}x de{" "}
              {installmentValue.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              {parseInt(snapshot?.installments || "1") === 1 ? " à vista" : ""}
            </Typography>
          </Box>

          <Divider />

          {/* Total */}
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body1" color="primary" fontWeight="bold">
              Valor final da compra
            </Typography>
            <Typography variant="h6" color="primary" fontWeight="bold">
              {totalAmount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button
          onClick={payWithCard}
          variant="contained"
          disabled={isProcessingPayment}
          startIcon={isProcessingPayment ? <CircularProgress size={20} /> : <FaCreditCard />}
          fullWidth
          size="large"
          sx={{
            py: 1.5,
            fontSize: "1rem",
            fontWeight: "bold",
            textTransform: "none",
            borderRadius: "10px",
          }}
        >
          {isProcessingPayment ? "Processando..." : "Comprar conexões"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
