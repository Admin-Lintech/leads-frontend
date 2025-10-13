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
  Grid,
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
                pb: 1,
              }}
            >
              Informações da Denúncia
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1,
              }}
            >
              <Box>
                <Typography variant="body2" color="text.secondary">
                  ID
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  #{complaint.id}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Status
                </Typography>
                <Chip
                  label={getStatusText(complaint.status)}
                  color={getStatusColor(complaint.status)}
                  variant="outlined"
                  size="small"
                />
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Tipo
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {getTypeText(complaint.type)}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Data da Denúncia
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {formatDate(complaint.created_at)}
                </Typography>
              </Box>
              <Box sx={{ gridColumn: { xs: "1", md: "1 / -1" } }}>
                <Typography variant="body2" color="text.secondary">
                  Descrição
                </Typography>
                <Typography variant="body1" fontWeight={500} sx={{ wordBreak: "break-word" }}>
                  {complaint.description}
                </Typography>
              </Box>
              <Box sx={{ gridColumn: { xs: "1", md: "1 / -1" } }}>
                <Typography variant="body2" color="text.secondary">
                  Anexos
                </Typography>
                <Typography variant="body1" fontWeight={500} sx={{ wordBreak: "break-word" }}>
                  <Grid
                    sx={{ display: "flex" }}
                    spacing={2}
                    direction="row"
                    flexWrap="wrap"
                    gap={2}
                  >
                    {complaint.files.map((file, index) => (
                      <Box
                        key={index}
                        component="a"
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          width: {
                            xs: "100%",
                            sm: "calc(50% - 8px)",
                            md: "calc(33.33% - 10.66px)",
                            lg: "calc(25% - 12px)",
                          },
                          p: 1.5,
                          border: "1px solid #B0C7E6",
                          borderRadius: "8px",
                          backgroundColor: "#F8FAFC",
                          textDecoration: "none",
                          "&:hover": {
                            backgroundColor: "rgba(0, 33, 78, 0.05)",
                          },
                        }}
                      >
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              fontSize: "14px",
                              fontWeight: 500,
                              color: "#00214E",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {file.original_name?.slice(0, 20)}
                            {file.original_name?.length > 20 ? "..." : ""}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              fontSize: "12px",
                              color: "#64748B",
                            }}
                          >
                            {(file.size / 1024).toFixed(2)} KB
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Grid>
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
                pb: 1,
              }}
            >
              Pessoas Envolvidas
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: complaint.target_user ? "1fr 1fr" : "1fr" },
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1,
              }}
            >
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Denunciante
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {complaint.user?.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {complaint.user?.email}
                </Typography>
              </Box>
              {complaint.target_user && (
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Usuário Alvo
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.target_user.name}
                  </Typography>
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
                  pb: 1,
                }}
              >
                Informações do Projeto
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: 2,
                  p: 2,
                  backgroundColor: "grey.50",
                  borderRadius: 1,
                }}
              >
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Nome do Projeto
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.job_post.title}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Orçamento
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.job_post.budget
                      ? new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(complaint.job_post.budget)
                      : "Não informado"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Tipo de Entrega
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.job_post.is_digital ? "Digital" : "Presencial"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Data Limite
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.job_post.deadline
                      ? new Date(complaint.job_post.deadline).toLocaleDateString("pt-BR")
                      : "Não informado"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Tipo de Projeto
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.job_post.is_enterprise ? "Empresarial" : "Individual"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Experiência Necessária
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.job_post.experiencie || "Não informado"}
                  </Typography>
                </Box>
                <Box sx={{ gridColumn: "1 / -1" }}>
                  <Typography variant="body2" color="text.secondary">
                    Contato
                  </Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {complaint.job_post.contact_name || "Não informado"}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    {complaint.job_post.contact_email &&
                      `Email: ${complaint.job_post.contact_email}`}
                    {complaint.job_post.contact_phone &&
                      ` • Tel: ${complaint.job_post.contact_phone}`}
                  </Typography>
                </Box>
                {complaint.job_post.description && (
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Descrição
                    </Typography>
                    <Typography variant="body1" fontWeight={500} sx={{ wordBreak: "break-word" }}>
                      {complaint.job_post.description}
                    </Typography>
                  </Box>
                )}
                {complaint.job_post.files && complaint.job_post.files.length > 0 && (
                  <Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Arquivos do Projeto ({complaint.job_post.files.length})
                    </Typography>
                    <Stack spacing={1}>
                      {complaint.job_post.files.map((file: any) => (
                        <Box
                          key={file.id}
                          component="a"
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            p: 1.5,
                            border: 1,
                            borderColor: "divider",
                            borderRadius: 1,
                            bgcolor: "background.paper",
                            textDecoration: "none",
                            transition: "all 0.2s",
                            "&:hover": {
                              bgcolor: "action.hover",
                              borderColor: "primary.main",
                            },
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography variant="body2" fontWeight={500} color="primary.main">
                              📎 {file.original_name}
                            </Typography>
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            {(file.size / 1024).toFixed(2)} KB
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                )}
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
                  pb: 1,
                }}
              >
                Resposta Anterior
              </Typography>
              <Box
                sx={{
                  p: 2,
                  backgroundColor: "grey.50",
                  borderRadius: 1,
                }}
              >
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
            <Button variant="contained" color="error" onClick={handleReject} startIcon={<Cancel />}>
              Rejeitar
            </Button>
          </Stack>
        )}

        {complaint.status === "resolved" && (
          <Button variant="contained" color="error" onClick={handleReject} startIcon={<Cancel />}>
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
