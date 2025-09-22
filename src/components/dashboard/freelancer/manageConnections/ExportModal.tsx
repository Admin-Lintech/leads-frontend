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

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  onExport: (limit?: number) => Promise<void>;
  currentFilters?: {
    month?: number;
    year?: number;
  };
}

export default function ExportModal({ open, onClose, onExport, currentFilters }: ExportModalProps) {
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
    if (currentFilters?.month && currentFilters?.year) {
      const monthNames = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
      ];
      return `${monthNames[currentFilters.month - 1]} de ${currentFilters.year}`;
    }
    if (currentFilters?.year) {
      return `Ano de ${currentFilters.year}`;
    }
    return "Todas as transações";
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <MdFileDownload size={24} />
          Exportar Histórico de Transações
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Período selecionado: <strong>{getFilterDescription()}</strong>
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
              <MenuItem value="all">Todos os itens</MenuItem>
            </Select>
          </FormControl>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            O arquivo será baixado em formato Excel (.xlsx) contendo as informações das transações selecionadas.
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