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
          {/* Informações da Denúncia */}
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
              Informações da Denúncia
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
                <Typography variant="body1" fontWeight={500}>#{complaint.id}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Status</Typography>
                <Chip
                  label={getStatusText(complaint.status)}
                  color={getStatusColor(complaint.status)}
                  variant="outlined"
                  size="small"
                />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Tipo</Typography>
                <Typography variant="body1" fontWeight={500}>
                  {getTypeText(complaint.type)}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Data da Denúncia</Typography>
                <Typography variant="body1" fontWeight={500}>{formatDate(complaint.created_at)}</Typography>
              </Box>
              <Box sx={{ gridColumn: { xs: "1", md: "1 / -1" } }}>
                <Typography variant="body2" color="text.secondary">Descrição</Typography>
                <Typography variant="body1" fontWeight={500} sx={{ wordBreak: "break-word" }}>
                  {complaint.description}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Pessoas Envolvidas */}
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
              Pessoas Envolvidas
            </Typography>
            <Box sx={{ 
              display: "grid", 
              gridTemplateColumns: { xs: "1fr", md: complaint.target_user ? "1fr 1fr" : "1fr" }, 
              gap: 2,
              p: 2,
              backgroundColor: "grey.50",
              borderRadius: 1
            }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Denunciante</Typography>
                <Typography variant="body1" fontWeight={500}>{complaint.user?.name}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {complaint.user?.email}
                </Typography>
              </Box>
              {complaint.target_user && (
                <Box>
                  <Typography variant="body2" color="text.secondary">Usuário Alvo</Typography>
                  <Typography variant="body1" fontWeight={500}>{complaint.target_user.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {complaint.target_user.email}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>

          {/* Projeto */}
          {complaint.job_post && (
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
                Informações do Projeto
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: "1fr", 
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1
              }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Nome do Projeto</Typography>
                  <Typography variant="body1" fontWeight={500}>{complaint.job_post.title}</Typography>
                </Box>
                {complaint.job_post.description && (
                  <Box>
                    <Typography variant="body2" color="text.secondary">Descrição</Typography>
                    <Typography variant="body1" fontWeight={500} sx={{ wordBreak: "break-word" }}>
                      {complaint.job_post.description}
                    </Typography>
                  </Box>
                )}
                <Box>
                  <Typography variant="body2" color="text.secondary">Arquivos do Projeto</Typography>
                  <Box sx={{ mt: 0.5 }}>
                    <a 
                      href="#futuramente-vai-exibir-os-arquivos" 
                      style={{ 
                        color: "#1976d2", 
                        textDecoration: "underline",
                        fontSize: "0.875rem",
                        fontWeight: 500
                      }}
                    >
                      Ver arquivos do projeto
                    </a>
                  </Box>
                </Box>
              </Box>
            </Box>
          )}

          {/* Resposta existente */}
          {complaint.response && (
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
                Resposta Anterior
              </Typography>
              <Box sx={{ 
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1
              }}>
                <Typography variant="body1" fontWeight={500} sx={{ wordBreak: "break-word" }}>
                  {complaint.response}
                </Typography>
              </Box>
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