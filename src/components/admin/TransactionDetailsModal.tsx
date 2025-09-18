import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import type { Transaction } from "@/models/transactions";

interface TransactionDetailsModalProps {
  open: boolean;
  onClose: () => void;
  transaction: Transaction | null;
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("pt-BR");
};

const formatCurrency = (amount: number) => {
  return (amount / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

const TransactionDetailsModal: React.FC<TransactionDetailsModalProps> = ({
  open,
  onClose,
  transaction,
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Detalhes da Transação</DialogTitle>
      <DialogContent>
        {transaction ? (
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography>
              <strong>ID:</strong> {transaction.id}
            </Typography>
            <Typography>
              <strong>ID da Transação:</strong> {transaction.transaction_id}
            </Typography>

            <Typography>
              <strong>Valor:</strong> {formatCurrency(transaction.amount)}
            </Typography>
            <Typography>
              <strong>Data:</strong> {formatDate(transaction.created_at)}
            </Typography>
            <Typography>
              <strong>Método de Pagamento:</strong> {transaction.payment_method}
            </Typography>
            <Typography mb={3}>
              <strong>Créditos:</strong> {transaction.credits}
            </Typography>
            <Box>
              <Typography
                sx={{
                  fontSize: "1.4rem",
                  mb: 1,
                  fontWeight: "bold",
                }}
              >
                Dados do usuario
              </Typography>
              <Typography>
                <strong>Nome:</strong> {transaction.user!.name}
              </Typography>
              <Typography>
                <strong>Email:</strong> {transaction.user!.email}
              </Typography>
              <Typography>
                <strong>Status:</strong>
                <span style={{ color: transaction.user!.status ? "green" : "red" }}>
                  {transaction.user!.status ? " Ativo" : " Inativo"}
                </span>
              </Typography>
              <Typography>
                <strong>Estado:</strong> {transaction.user!.state}
              </Typography>
              <Typography>
                <strong>Documento:</strong> {transaction.user!.document}
              </Typography>
              <Typography>
                <strong>Telefone:</strong> {transaction.user!.phone || "Não informado"}
              </Typography>
            </Box>
          </Box>
        ) : (
          <Typography>Nenhuma transação selecionada.</Typography>
        )}
      </DialogContent>
      <DialogActions
        sx={{
          paddingBottom: "1rem",
        }}
      >
        <Button onClick={onClose} variant="contained" color="primary">
          Fechar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TransactionDetailsModal;
