import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { MdFileDownload } from "react-icons/md";

interface AdminExportModalProps {
  open: boolean;
  onClose: () => void;
  onExport: (limit?: number) => Promise<void>;
  currentFilters?: {
    search?: string;
    status?: string;
    payment_method?: string;
    date_from?: string;
    date_to?: string;
  };
}

export default function AdminExportModal({ open, onClose, onExport, currentFilters }: AdminExportModalProps) {
  const [limit, setLimit] = useState<string>("100");
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const exportLimit = limit === "all" ? undefined : parseInt(limit);
      await onExport(exportLimit);
      onClose();
    } catch (error) {
      console.error("Erro ao exportar:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleClose = () => {
    if (!isExporting) {
      onClose();
    }
  };

  const getFilterDescription = () => {
    const filters = [];
    
    if (currentFilters?.search) {
      filters.push(`Busca: "${currentFilters.search}"`);
    }
    
    if (currentFilters?.status) {
      const statusMap: Record<string, string> = {
        pending: "Pendente",
        paid: "Pago", 
        canceled: "Cancelado",
        refunded: "Reembolsado"
      };
      filters.push(`Status: ${statusMap[currentFilters.status]}`);
    }
    
    if (currentFilters?.payment_method) {
      const methodMap: Record<string, string> = {
        pix: "Pix",
        credit_card: "Cartão de Crédito",
        boleto: "Boleto"
      };
      filters.push(`Pagamento: ${methodMap[currentFilters.payment_method]}`);
    }
    
    if (currentFilters?.date_from || currentFilters?.date_to) {
      const dateFrom = currentFilters.date_from ? new Date(currentFilters.date_from).toLocaleDateString('pt-BR') : '';
      const dateTo = currentFilters.date_to ? new Date(currentFilters.date_to).toLocaleDateString('pt-BR') : '';
      
      if (dateFrom && dateTo) {
        filters.push(`Período: ${dateFrom} a ${dateTo}`);
      } else if (dateFrom) {
        filters.push(`A partir de: ${dateFrom}`);
      } else if (dateTo) {
        filters.push(`Até: ${dateTo}`);
      }
    }
    
    return filters.length > 0 ? filters.join(" | ") : "Todas as transações";
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <MdFileDownload size={24} />
          Exportar Transações (Admin)
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Filtros aplicados: <strong>{getFilterDescription()}</strong>
          </Typography>

          <FormControl fullWidth>
            <InputLabel>Quantidade de itens</InputLabel>
            <Select
              value={limit}
              label="Quantidade de itens"
              onChange={(e) => setLimit(e.target.value)}
              disabled={isExporting}
            >
              <MenuItem value="50">50 itens</MenuItem>
              <MenuItem value="100">100 itens</MenuItem>
              <MenuItem value="250">250 itens</MenuItem>
              <MenuItem value="500">500 itens</MenuItem>
              <MenuItem value="1000">1.000 itens</MenuItem>
              <MenuItem value="2500">2.500 itens</MenuItem>
              <MenuItem value="5000">5.000 itens</MenuItem>
              <MenuItem value="all">Todos os itens</MenuItem>
            </Select>
          </FormControl>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            O arquivo Excel incluirá: ID da transação, usuário, email, data, créditos, valor, método de pagamento, status e descrição.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={isExporting}>
          Cancelar
        </Button>
        <Button
          onClick={handleExport}
          variant="contained"
          disabled={isExporting}
          startIcon={isExporting ? <CircularProgress size={16} /> : <MdFileDownload />}
        >
          {isExporting ? "Exportando..." : "Exportar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}