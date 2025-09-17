import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  TextField,
  Stack,
  Divider,
  IconButton,
} from "@mui/material";
import { Close, CheckCircle, Cancel } from "@mui/icons-material";
import type { Complaint, ComplaintStatus } from "../../types/complaint";

interface ComplaintDetailsModalProps {
  open: boolean;
  onClose: () => void;
  complaint: Complaint | null;
  response: string;
  onResponseChange: (value: string) => void;
  onApprove: (complaint: Complaint) => Promise<void>;
  onReject: (complaint: Complaint) => Promise<void>;
}

const ComplaintDetailsModal: React.FC<ComplaintDetailsModalProps> = ({
  open,
  onClose,
  complaint,
  response,
  onResponseChange,
  onApprove,
  onReject,
}) => {
  if (!complaint) return null;

  const getStatusText = (status: ComplaintStatus): string => {
    switch (status) {
      case "pending":
        return "Pendente";
      case "resolved":
        return "Aprovada";
      case "rejected":
        return "Rejeitada";
      default:
        return "Desconhecido";
    }
  };

  const getStatusColor = (status: ComplaintStatus) => {
    switch (status) {
      case "pending":
        return "warning";
      case "resolved":
        return "success";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case "spam":
        return "Spam";
      case "abuse":
        return "Abuso";
      case "fraud":
        return "Fraude";
      case "harassment":
        return "Assédio";
      case "inappropriate_content":
        return "Conteúdo Inadequado";
      case "contract_violation":
        return "Violação de Contrato";
      case "other":
        return "Outro";
      default:
        return type;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleApprove = async () => {
    await onApprove(complaint);
    onClose();
  };

  const handleReject = async () => {
    await onReject(complaint);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxHeight: "90vh",
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="h6" component="div">
            Detalhes da Denúncia #{complaint.id}
          </Typography>
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={3}>
          {/* Status */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Status
            </Typography>
            <Chip
              label={getStatusText(complaint.status)}
              color={getStatusColor(complaint.status)}
              variant="outlined"
            />
          </Box>

          {/* Tipo */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Tipo
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {getTypeText(complaint.type)}
            </Typography>
          </Box>

          {/* Descrição */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Descrição
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {complaint.description}
            </Typography>
          </Box>

          {/* Denunciante */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Denunciante
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {complaint.user?.name} ({complaint.user?.email})
            </Typography>
          </Box>

          {/* Usuário Alvo */}
          {complaint.target_user && (
            <Box>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Usuário Alvo
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {complaint.target_user.name} ({complaint.target_user.email})
              </Typography>
            </Box>
          )}

          {/* Projeto */}
          {complaint.job_post && (
            <Box>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Projeto
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {complaint.job_post.title}
              </Typography>
            </Box>
          )}

          {/* Data */}
          <Box>
            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
              Data da Denúncia
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formatDate(complaint.created_at)}
            </Typography>
          </Box>

          {/* Resposta existente */}
          {complaint.response && (
            <Box>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Resposta Anterior
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {complaint.response}
              </Typography>
            </Box>
          )}

          <Divider />

          {/* Campo de resposta */}
          <Box>
            <TextField
              fullWidth
              label="Resposta (opcional)"
              multiline
              rows={4}
              value={response}
              onChange={(e) => onResponseChange(e.target.value)}
              placeholder="Digite uma resposta para o usuário..."
              variant="outlined"
            />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} color="inherit">
          Cancelar
        </Button>
        
        {complaint.status === "pending" && (
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              color="success"
              onClick={handleApprove}
              startIcon={<CheckCircle />}
            >
              Aprovar
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleReject}
              startIcon={<Cancel />}
            >
              Rejeitar
            </Button>
          </Stack>
        )}
        
        {complaint.status === "resolved" && (
          <Button
            variant="contained"
            color="error"
            onClick={handleReject}
            startIcon={<Cancel />}
          >
            Rejeitar
          </Button>
        )}
        
        {complaint.status === "rejected" && (
          <Button
            variant="contained"
            color="success"
            onClick={handleApprove}
            startIcon={<CheckCircle />}
          >
            Aprovar
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ComplaintDetailsModal;