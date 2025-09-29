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
};

const formatDocument = (document: string) => {
  if (!document) return "Não informado";
  const clean = document.replace(/\D/g, "");
  if (clean.length === 11) {
    // CPF: 000.000.000-00
    return clean.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  } else if (clean.length === 14) {
    // CNPJ: 00.000.000/0000-00
    return clean.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
  }
  return document;
};

const formatPhone = (phone: string | null) => {
  if (!phone) return "Não informado";
  const clean = phone.replace(/\D/g, "");
  if (clean.length === 11) {
    // Celular: (00) 90000-0000
    return clean.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  } else if (clean.length === 10) {
    // Telefone fixo: (00) 0000-0000
    return clean.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  }
  return phone;
};

const getPaymentMethodLabel = (method: string) => {
  const methods: Record<string, string> = {
    pix: "PIX",
    credit_card: "Cartão de Crédito",
    boleto: "Boleto Bancário",
  };
  return methods[method] || method;
};

const TransactionDetailsModal: React.FC<TransactionDetailsModalProps> = ({
  open,
  onClose,
  transaction,
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle 
        sx={{ 
          backgroundColor: "primary.main", 
          color: "white", 
          fontWeight: "bold" 
        }}
      >
        Detalhes da Transação
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        {transaction ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Informações da Transação */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Informações da Transação
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1
              }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">ID</Typography>
                  <Typography variant="body1" fontWeight={500}>#{transaction.id}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">ID da Transação</Typography>
                  <Typography variant="body1" fontWeight={500}>{transaction.transaction_id}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Valor</Typography>
                  <Typography variant="h6" color="success.main" fontWeight="bold">
                    {formatCurrency(transaction.amount)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Créditos</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {transaction.credits} {transaction.credits === 1 ? "crédito" : "créditos"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Data</Typography>
                  <Typography variant="body1" fontWeight={500}>{formatDate(transaction.created_at)}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Método de Pagamento</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {getPaymentMethodLabel(transaction.payment_method)}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Dados do Usuário */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Dados do Usuário
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1
              }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Nome</Typography>
                  <Typography variant="body1" fontWeight={500}>{transaction.user!.name}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Email</Typography>
                  <Typography variant="body1" fontWeight={500}>{transaction.user!.email}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Status</Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: transaction.user!.status ? "success.main" : "error.main"
                      }}
                    />
                    <Typography 
                      variant="body1" 
                      fontWeight={500}
                      sx={{ color: transaction.user!.status ? "success.main" : "error.main" }}
                    >
                      {transaction.user!.status ? "Ativo" : "Inativo"}
                    </Typography>
                  </Box>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Estado</Typography>
                  <Typography variant="body1" fontWeight={500}>{transaction.user!.state || "Não informado"}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Documento</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatDocument(transaction.user!.document)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Telefone</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatPhone(transaction.user!.phone)}
                  </Typography>
                </Box>
              </Box>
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
