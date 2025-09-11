import React, { useState, useEffect } from "react";
import AdminLayout from "../../components/layouts/AdminLayout";
import { useComplaints } from "../../hooks/useComplaints";
import type { ComplaintFilters, Complaint, ComplaintStatus } from "../../types/complaint";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemButton,
  Chip,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
  Pagination,
  Stack,
  Divider,
} from "@mui/material";

const ComplaintModeration: React.FC = () => {
  const { complaints, loading, error, pagination, fetchComplaints, updateComplaint } = useComplaints();
  const [filters, setFilters] = useState<ComplaintFilters>({
    page: 1,
    per_page: 15,
    status: "pending",
  });
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [response, setResponse] = useState("");
  const [status, setStatus] = useState<ComplaintStatus>("pending");

  useEffect(() => {
    fetchComplaints(filters);
  }, [filters]);

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleStatusFilter = (newStatus: ComplaintStatus) => {
    setFilters(prev => ({ ...prev, status: newStatus, page: 1 }));
  };

  const handleSelectComplaint = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setResponse(complaint.response || "");
    setStatus(complaint.status);
  };

  const handleUpdateComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    try {
      await updateComplaint(selectedComplaint.id, {
        status,
        response: response.trim() || undefined,
      });
      setSelectedComplaint(null);
      setResponse("");
      setStatus("pending" as ComplaintStatus);
      // Recarregar a lista
      fetchComplaints(filters);
    } catch (err: any) {
      alert(err.message);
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

  const getStatusText = (status: ComplaintStatus) => {
    switch (status) {
      case "pending":
        return "Pendente";
      case "resolved":
        return "Aprovada";
      case "rejected":
        return "Rejeitada";
      default:
        return status;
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

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Moderação de Denúncias
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Analise e responda às denúncias dos usuários
        </Typography>
      </Box>

      {/* Filtros */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Stack direction="row" spacing={2}>
            <Button
              variant={filters.status === "pending" ? "contained" : "outlined"}
              color={filters.status === "pending" ? "warning" : "inherit"}
              onClick={() => handleStatusFilter("pending")}
            >
              Pendentes
            </Button>
            <Button
              variant={filters.status === "resolved" ? "contained" : "outlined"}
              color={filters.status === "resolved" ? "success" : "inherit"}
              onClick={() => handleStatusFilter("resolved")}
            >
              Aprovadas
            </Button>
            <Button
              variant={filters.status === "rejected" ? "contained" : "outlined"}
              color={filters.status === "rejected" ? "error" : "inherit"}
              onClick={() => handleStatusFilter("rejected")}
            >
              Rejeitadas
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", lg: "row" } }}>
        {/* Lista de Denúncias */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Denúncias ({getStatusText(filters.status || "pending")})
            </Typography>
            
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            
            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <>
                <List sx={{ maxHeight: 400, overflow: "auto" }}>
                  {complaints.map((complaint) => (
                    <ListItem key={complaint.id} disablePadding>
                      <ListItemButton
                        onClick={() => handleSelectComplaint(complaint)}
                        selected={selectedComplaint?.id === complaint.id}
                        sx={{
                          border: 1,
                          borderColor: selectedComplaint?.id === complaint.id ? "primary.main" : "grey.300",
                          borderRadius: 1,
                          mb: 1,
                          p: 2,
                        }}
                      >
                        <Box sx={{ width: "100%" }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                            <Typography variant="subtitle2" fontWeight="bold">
                              #{complaint.id}
                            </Typography>
                            <Chip
                              label={getStatusText(complaint.status)}
                              size="small"
                              color={
                                complaint.status === "pending" ? "warning" :
                                complaint.status === "resolved" ? "success" : "error"
                              }
                              variant="outlined"
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {complaint.description.length > 100 
                              ? complaint.description.substring(0, 100) + "..."
                              : complaint.description
                            }
                          </Typography>
                          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                            <Typography variant="caption" color="text.secondary">
                              Denunciante: {complaint.user?.name}
                            </Typography>
                            {complaint.target_user && (
                              <Typography variant="caption" color="text.secondary">
                                Usuário alvo: {complaint.target_user.name}
                              </Typography>
                            )}
                            <Typography variant="caption" color="text.secondary">
                              Data: {formatDate(complaint.created_at)}
                            </Typography>
                          </Box>
                        </Box>
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>

                {/* Paginação */}
                {pagination.last_page > 1 && (
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      {pagination.current_page} de {pagination.last_page}
                    </Typography>
                    <Pagination
                      count={pagination.last_page}
                      page={pagination.current_page}
                      onChange={(_, page) => handlePageChange(page)}
                      color="primary"
                      size="small"
                    />
                  </Box>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Detalhes da Denúncia */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Detalhes da Denúncia
            </Typography>
            
            {selectedComplaint ? (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <Box>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Descrição
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedComplaint.description}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Tipo
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {getTypeText(selectedComplaint.type)}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Denunciante
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedComplaint.user?.name} ({selectedComplaint.user?.email})
                  </Typography>
                </Box>

                {selectedComplaint.target_user && (
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                      Usuário Alvo
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedComplaint.target_user.name} ({selectedComplaint.target_user.email})
                    </Typography>
                  </Box>
                )}

                {selectedComplaint.job_post && (
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                      Projeto
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedComplaint.job_post.title}
                    </Typography>
                  </Box>
                )}

                <Divider />

                <Box component="form" onSubmit={handleUpdateComplaint} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={status}
                      label="Status"
                      onChange={(e) => setStatus(e.target.value as ComplaintStatus)}
                    >
                      <MenuItem value="pending">Pendente</MenuItem>
                      <MenuItem value="resolved">Aprovar</MenuItem>
                      <MenuItem value="rejected">Rejeitar</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField
                    fullWidth
                    label="Resposta (opcional)"
                    multiline
                    rows={4}
                    value={response}
                    onChange={(e) => setResponse(e.target.value)}
                    placeholder="Digite uma resposta para o usuário..."
                    variant="outlined"
                  />

                  <Stack direction="row" spacing={2}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      fullWidth
                    >
                      Salvar
                    </Button>
                    <Button
                      type="button"
                      variant="outlined"
                      color="inherit"
                      fullWidth
                      onClick={() => setSelectedComplaint(null)}
                    >
                      Cancelar
                    </Button>
                  </Stack>
                </Box>
              </Box>
            ) : (
              <Box sx={{ textAlign: "center", py: 8 }}>
                <Typography variant="body1" color="text.secondary">
                  Selecione uma denúncia para ver os detalhes
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </AdminLayout>
  );
};

export default ComplaintModeration;
