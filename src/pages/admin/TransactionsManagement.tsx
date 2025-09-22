import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
} from "@mui/material";
import { Search, Visibility } from "@mui/icons-material";
import { MdFileDownload } from "react-icons/md";
import AdminLayout from "@/layouts/AdminLayout";
import { usePagination } from "@/hooks/usePagination";
import type { Transaction } from "@/models/transactions";

import { fetchTransactionsAdmin } from "@/stores/admin/adminTransactionsActions";
import TransactionDetailsModal from "@/components/admin/TransactionDetailsModal";
import AdminExportModal from "@/components/admin/AdminExportModal";
import { exportAdminTransactions } from "@/api/exportApi";

const TransactionsManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [orderBy, setOrderBy] = useState<"asc" | "desc">("desc");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [status, setStatus] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const {
    pageData: transactions,
    isLoading: loading,
    updateFilters,
  } = usePagination({
    key: "adminTransactions",
    fetchData: fetchTransactionsAdmin,
    limit: 15,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({
      search: searchTerm || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      order_by: sortBy,
      sort_by: orderBy,
      status: status || undefined,
      payment_method: paymentMethod || undefined,
    });
  };

  const handleSort = (column: string) => {
    const isCurrentColumn = sortBy === column;
    const newOrder = isCurrentColumn && orderBy === "desc" ? "asc" : "desc";
    setSortBy(column);
    setOrderBy(newOrder);
    updateFilters({
      search: searchTerm || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      order_by: column,
      sort_by: newOrder,
      status: status || undefined,
      payment_method: paymentMethod || undefined,
    });
  };

  // Removido handlePageChange pois não está sendo usado

  const handleViewTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTransaction(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  const formatCurrency = (amount: number) => {
    return (amount / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const handleExport = async (limit?: number) => {
    const currentFilters = {
      search: searchTerm || undefined,
      status: status || undefined,
      payment_method: paymentMethod || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      limit,
    };

    await exportAdminTransactions(currentFilters);
  };

  const getCurrentFilters = () => ({
    search: searchTerm,
    status,
    payment_method: paymentMethod,
    date_from: dateFrom,
    date_to: dateTo,
  });

  return (
    <AdminLayout>
      <Box sx={{ mb: 4, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Gerenciamento de Transações
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Visualize todas as transações da plataforma
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<MdFileDownload />}
          onClick={() => setExportModalOpen(true)}
          sx={{ mt: 1 }}
        >
          Exportar Excel
        </Button>
      </Box>
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box component="form" onSubmit={handleSearch}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 2 }}>
              <Box sx={{ flex: 1, minWidth: "250px" }}>
                <TextField
                  fullWidth
                  label="Buscar"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="ID, usuário..."
                  variant="outlined"
                  InputProps={{
                    startAdornment: <Search sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <TextField
                  fullWidth
                  label="Data (início)"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <TextField
                  fullWidth
                  label="Data (fim)"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "180px" }}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel id="status-label">Status</InputLabel>
                  <Select
                    labelId="status-label"
                    label="Status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <MenuItem value="">Todos</MenuItem>
                    <MenuItem value="pending">Pendente</MenuItem>
                    <MenuItem value="paid">Pago</MenuItem>
                    <MenuItem value="canceled">Cancelado</MenuItem>
                    <MenuItem value="refunded">Reembolsado</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: 1, minWidth: "180px" }}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel id="payment-method-label">Método de Pagamento</InputLabel>
                  <Select
                    labelId="payment-method-label"
                    label="Método de Pagamento"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <MenuItem value="">Todos</MenuItem>
                    <MenuItem value="pix">Pix</MenuItem>
                    <MenuItem value="credit_card">Cartão de Crédito</MenuItem>
                    <MenuItem value="boleto">Boleto</MenuItem>
                    {/* Adicione outros métodos conforme necessário */}
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      onClick={() => handleSort("transaction_id")}
                      style={{ cursor: "pointer" }}
                    >
                      ID da transação
                    </TableCell>
                    <TableCell onClick={() => handleSort("user_id")} style={{ cursor: "pointer" }}>
                      Usuário
                    </TableCell>
                    <TableCell onClick={() => handleSort("amount")} style={{ cursor: "pointer" }}>
                      Valor
                    </TableCell>
                    <TableCell onClick={() => handleSort("credits")} style={{ cursor: "pointer" }}>
                      Créditos
                    </TableCell>
                    <TableCell
                      onClick={() => handleSort("created_at")}
                      style={{ cursor: "pointer" }}
                    >
                      Data
                    </TableCell>
                    <TableCell>Ações</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions.map((transaction: Transaction) => (
                    <TableRow key={transaction.transaction_id}>
                      <TableCell>{transaction.transaction_id}</TableCell>
                      <TableCell>{transaction.user?.name}</TableCell>
                      <TableCell>{formatCurrency(transaction.amount)}</TableCell>
                      <TableCell>{transaction.credits}</TableCell>
                      <TableCell>{formatDate(transaction.created_at)}</TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleViewTransaction(transaction)}>
                          <Visibility />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
      {/* Modal de visualização detalhada */}
      <TransactionDetailsModal
        open={modalOpen}
        onClose={handleCloseModal}
        transaction={selectedTransaction}
      />
      
      {/* Modal de exportação */}
      <AdminExportModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        onExport={handleExport}
        currentFilters={getCurrentFilters()}
      />
    </AdminLayout>
  );
};

export default TransactionsManagement;
