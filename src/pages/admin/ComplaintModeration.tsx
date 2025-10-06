import React, { useState, useEffect } from "react";
import AdminLayout from "@/layouts/AdminLayout";
import { usePagination } from "@/hooks/usePagination";
import { fetchComplaintsAdmin, updateComplaintAdmin } from "@/stores/admin/adminComplaintsActions";
import type { Complaint, ComplaintStatus } from "@/types/complaint";
import ComplaintDetailsModal from "@/components/admin/ComplaintDetailsModal";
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
  CircularProgress,
  Pagination,
  Stack,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { CheckCircle, Cancel, Search } from "@mui/icons-material";
import { useAppDispatch } from "../../stores";
import { showToast, ToastSeverity } from "../../stores/toast";

const ComplaintModeration: React.FC = () => {
  const dispatch = useAppDispatch();
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [response, setResponse] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [orderBy, setOrderBy] = useState<"asc" | "desc">("desc");
  const [statusFilter, setStatusFilter] = useState<ComplaintStatus>("pending");
  const [searchTerm, setSearchTerm] = useState("");

  // Estados para o modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalComplaint, setModalComplaint] = useState<Complaint | null>(null);
  const [modalResponse, setModalResponse] = useState("");

  // Lista reduzida para seleção (primeiros 5)
  const {
    pageData: complaintsPreview,
    isLoading: loadingPreview,
    updateFilters: updatePreviewFilters,
    updateItem: updatePreviewItem,
    deleteItems: deletePreviewItems,
    total: previewTotal,
  } = usePagination({
    key: "complaintsPreview",
    fetchData: fetchComplaintsAdmin,
    limit: 5,
  });

  // Lista completa para tabela
  const {
    pageData: complaintsTable,
    isLoading: loadingTable,
    totalPages,
    page: currentPage,
    setPage,
    updateFilters: updateTableFilters,
    updateItem: updateTableItem,
    deleteItems: deleteTableItems,
    total: tableTotal,
  } = usePagination({
    key: "complaintsTable",
    fetchData: fetchComplaintsAdmin,
    limit: 15,
  });

  const [previewDataReady, setPreviewDataReady] = useState(false);
  const [tableDataReady, setTableDataReady] = useState(false);

  useEffect(() => {
    const initialFilters = {
      status: statusFilter,
      order_by: sortBy,
      sort_by: orderBy,
    };

    const timer = setTimeout(() => {
      updatePreviewFilters(initialFilters);
      updateTableFilters(initialFilters);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loadingPreview && previewTotal >= 0) {
      setPreviewDataReady(true);

      if (previewTotal === 0 && complaintsPreview?.length > 0) {
        const currentFilters = {
          status: statusFilter,
          search: searchTerm || undefined,
          order_by: sortBy,
          sort_by: orderBy,
        };
        updatePreviewFilters(currentFilters);
      }
    }
  }, [loadingPreview, previewTotal, complaintsPreview, statusFilter, searchTerm, sortBy, orderBy]);

  useEffect(() => {
    if (!loadingTable && tableTotal >= 0) {
      setTableDataReady(true);

      if (tableTotal === 0 && complaintsTable?.length > 0) {
        const currentFilters = {
          status: statusFilter,
          search: searchTerm || undefined,
          order_by: sortBy,
          sort_by: orderBy,
        };
        updateTableFilters(currentFilters);
      }
    }
  }, [loadingTable, tableTotal, complaintsTable, statusFilter, searchTerm, sortBy, orderBy]);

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

  const handleStatusFilter = (newStatus: ComplaintStatus) => {
    setStatusFilter(newStatus);
    setSelectedComplaint(null);
    setResponse("");

    setPreviewDataReady(false);
    setTableDataReady(false);

    const filters = {
      status: newStatus,
      search: searchTerm || undefined,
      order_by: sortBy,
      sort_by: orderBy,
    };
    updatePreviewFilters(filters);
    updateTableFilters(filters);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    setPreviewDataReady(false);
    setTableDataReady(false);

    const filters = {
      status: statusFilter,
      search: searchTerm || undefined,
      order_by: sortBy,
      sort_by: orderBy,
    };
    updatePreviewFilters(filters);
    updateTableFilters(filters);
  };

  const handleSort = (column: string) => {
    const isCurrentColumn = sortBy === column;
    const newOrder = isCurrentColumn && orderBy === "desc" ? "asc" : "desc";

    setSortBy(column);
    setOrderBy(newOrder);

    setPreviewDataReady(false);
    setTableDataReady(false);

    const filters = {
      status: statusFilter,
      search: searchTerm || undefined,
      order_by: column,
      sort_by: newOrder,
    };
    updatePreviewFilters(filters);
    updateTableFilters(filters);
  };

  const handleSelectComplaint = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setResponse(complaint.response || "");
  };

  const handleOpenModal = (complaint: Complaint) => {
    setModalComplaint(complaint);
    setModalResponse(complaint.response || "");
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalComplaint(null);
    setModalResponse("");
  };

  const handleApprove = async (complaint: Complaint) => {
    const responseText = selectedComplaint?.id === complaint.id ? response : modalResponse;
    try {
      await dispatch(
        updateComplaintAdmin({
          id: complaint.id,
          data: { status: "resolved", response: responseText.trim() || undefined },
        })
      ).unwrap();

      if (selectedComplaint?.id === complaint.id) {
        setSelectedComplaint(null);
        setResponse("");
      }

      if (modalOpen && modalComplaint?.id === complaint.id) {
        handleCloseModal();
      }

      dispatch(
        showToast({
          message: "Denúncia aprovada com sucesso!",
          severity: ToastSeverity.Success,
        })
      );

      if (statusFilter === "pending") {
        deletePreviewItems((c) => c.id === complaint.id);

        deleteTableItems((c) => c.id === complaint.id);

        setTimeout(() => {
          updatePreviewFilters({
            status: statusFilter,
            search: searchTerm || undefined,
            order_by: sortBy,
            sort_by: orderBy,
          });
          updateTableFilters({
            status: statusFilter,
            search: searchTerm || undefined,
            order_by: sortBy,
            sort_by: orderBy,
          });
        }, 500);
      } else {
        const updatedComplaint = {
          ...complaint,
          status: "resolved" as ComplaintStatus,
          response: responseText.trim() || undefined,
        };
        updatePreviewItem(updatedComplaint, (c) => c.id === complaint.id);
        updateTableItem(updatedComplaint, (c) => c.id === complaint.id);
      }
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao aprovar denúncia",
          severity: ToastSeverity.Error,
        })
      );
    }
  };

  const handleReject = async (complaint: Complaint) => {
    const responseText = selectedComplaint?.id === complaint.id ? response : modalResponse;
    try {
      await dispatch(
        updateComplaintAdmin({
          id: complaint.id,
          data: { status: "rejected", response: responseText.trim() || undefined },
        })
      ).unwrap();

      if (selectedComplaint?.id === complaint.id) {
        setSelectedComplaint(null);
        setResponse("");
      }

      if (modalOpen && modalComplaint?.id === complaint.id) {
        handleCloseModal();
      }

      dispatch(
        showToast({
          message: "Denúncia rejeitada com sucesso!",
          severity: ToastSeverity.Success,
        })
      );

      if (statusFilter === "pending") {
        deletePreviewItems((c) => c.id === complaint.id);

        deleteTableItems((c) => c.id === complaint.id);

        setTimeout(() => {
          updatePreviewFilters({
            status: statusFilter,
            search: searchTerm || undefined,
            order_by: sortBy,
            sort_by: orderBy,
          });
          updateTableFilters({
            status: statusFilter,
            search: searchTerm || undefined,
            order_by: sortBy,
            sort_by: orderBy,
          });
        }, 500);
      } else {
        const updatedComplaint = {
          ...complaint,
          status: "rejected" as ComplaintStatus,
          response: responseText.trim() || undefined,
        };
        updatePreviewItem(updatedComplaint, (c) => c.id === complaint.id);
        updateTableItem(updatedComplaint, (c) => c.id === complaint.id);
      }
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao rejeitar denúncia",
          severity: ToastSeverity.Error,
        })
      );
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
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 2 }}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant={statusFilter === "pending" ? "contained" : "outlined"}
                color={statusFilter === "pending" ? "warning" : "inherit"}
                onClick={() => handleStatusFilter("pending")}
              >
                Pendentes
              </Button>
              <Button
                variant={statusFilter === "resolved" ? "contained" : "outlined"}
                color={statusFilter === "resolved" ? "success" : "inherit"}
                onClick={() => handleStatusFilter("resolved")}
              >
                Aprovadas
              </Button>
              <Button
                variant={statusFilter === "rejected" ? "contained" : "outlined"}
                color={statusFilter === "rejected" ? "error" : "inherit"}
                onClick={() => handleStatusFilter("rejected")}
              >
                Rejeitadas
              </Button>
            </Box>
            <Box sx={{ flex: 1, minWidth: "250px" }} component="form" onSubmit={handleSearch}>
              <TextField
                fullWidth
                label="Buscar"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por descrição..."
                variant="outlined"
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: "text.secondary" }} />,
                }}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", lg: "row" } }}>
        {/* Lista de Denúncias */}
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Denúncias ({getStatusText(statusFilter || "pending")})
            </Typography>

            {loadingPreview || !previewDataReady ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                <CircularProgress />
              </Box>
            ) : previewTotal === 0 || complaintsPreview?.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 4 }}>
                <Typography variant="body2" color="text.secondary">
                  Nenhuma denúncia encontrada para o filtro selecionado.
                </Typography>
              </Box>
            ) : (
              <>
                <List sx={{ maxHeight: 400, overflow: "auto" }}>
                  {complaintsPreview?.map((complaint: Complaint) => (
                    <ListItem key={complaint.id} disablePadding>
                      <ListItemButton
                        onClick={() => handleSelectComplaint(complaint)}
                        selected={selectedComplaint?.id === complaint.id}
                        sx={{
                          border: 1,
                          borderColor:
                            selectedComplaint?.id === complaint.id ? "primary.main" : "grey.300",
                          borderRadius: 1,
                          mb: 1,
                          p: 2,
                        }}
                      >
                        <Box sx={{ width: "100%" }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              mb: 1,
                            }}
                          >
                            <Typography variant="subtitle2" fontWeight="bold">
                              #{complaint.id}
                            </Typography>
                            <Chip
                              label={getStatusText(complaint.status)}
                              size="small"
                              color={
                                complaint.status === "pending"
                                  ? "warning"
                                  : complaint.status === "resolved"
                                  ? "success"
                                  : "error"
                              }
                              variant="outlined"
                            />
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {complaint.description.length > 100
                              ? complaint.description.substring(0, 100) + "..."
                              : complaint.description}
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

                {/* Sem paginação para a lista prévia */}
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
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Nome:</strong> {selectedComplaint.job_post.title}
                      </Typography>
                      {selectedComplaint.job_post.description && (
                        <Typography variant="body2" color="text.secondary">
                          <strong>Descrição:</strong> {selectedComplaint.job_post.description}
                        </Typography>
                      )}
                      {selectedComplaint.job_post.files && selectedComplaint.job_post.files.length > 0 && (
                        <Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            <strong>Arquivos do Projeto ({selectedComplaint.job_post.files.length}):</strong>
                          </Typography>
                          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            {selectedComplaint.job_post.files.map((file: any) => (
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
                                  p: 1,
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
                                <Typography variant="body2" fontWeight={500} color="primary.main">
                                  📎 {file.original_name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {(file.size / 1024).toFixed(2)} KB
                                </Typography>
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </Box>
                )}

                <Divider />

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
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

                  <Stack direction="row" spacing={2} justifyContent="center">
                    {selectedComplaint.status === "pending" && (
                      <>
                        <Button
                          variant="contained"
                          color="success"
                          onClick={() => handleApprove(selectedComplaint)}
                          startIcon={<CheckCircle />}
                        >
                          Aprovar
                        </Button>
                        <Button
                          variant="contained"
                          color="error"
                          onClick={() => handleReject(selectedComplaint)}
                          startIcon={<Cancel />}
                        >
                          Rejeitar
                        </Button>
                      </>
                    )}
                    {/*                     
                    {selectedComplaint.status === "resolved" && (
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleReject(selectedComplaint)}
                        startIcon={<Cancel />}
                      >
                        Rejeitar
                      </Button>
                    )}
                    {selectedComplaint.status === "rejected" && (
                      <Button
                        variant="contained"
                        color="success"
                        onClick={() => handleApprove(selectedComplaint)}
                        startIcon={<CheckCircle />}
                      >
                        Aprovar
                      </Button>
                    )} */}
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

      {/* Tabela de Denúncias */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Todas as Denúncias
          </Typography>

          {loadingTable || !tableDataReady ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : tableTotal === 0 || complaintsTable?.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Nenhuma denúncia encontrada para o filtro selecionado.
              </Typography>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        <TableSortLabel
                          active={sortBy === "id"}
                          direction={sortBy === "id" ? orderBy : "asc"}
                          onClick={() => handleSort("id")}
                        >
                          ID
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>
                        <TableSortLabel
                          active={sortBy === "description"}
                          direction={sortBy === "description" ? orderBy : "asc"}
                          onClick={() => handleSort("description")}
                        >
                          Descrição
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>
                        <TableSortLabel
                          active={sortBy === "status"}
                          direction={sortBy === "status" ? orderBy : "asc"}
                          onClick={() => handleSort("status")}
                        >
                          Status
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>
                        <TableSortLabel
                          active={sortBy === "created_at"}
                          direction={sortBy === "created_at" ? orderBy : "asc"}
                          onClick={() => handleSort("created_at")}
                        >
                          Data
                        </TableSortLabel>
                      </TableCell>
                      <TableCell>Ações</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {complaintsTable?.map((complaint: Complaint) => (
                      <TableRow key={complaint.id} hover>
                        <TableCell>{complaint.id}</TableCell>
                        <TableCell>
                          <Typography variant="body2" noWrap sx={{ maxWidth: 200 }}>
                            {complaint.description}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={getStatusText(complaint.status)}
                            color={getStatusColor(complaint.status)}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          {new Date(complaint.created_at).toLocaleDateString("pt-BR")}
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleOpenModal(complaint)}
                            >
                              Ver
                            </Button>
                            {complaint.status === "pending" && (
                              <>
                                <Button
                                  size="small"
                                  variant="contained"
                                  color="success"
                                  onClick={() => handleApprove(complaint)}
                                >
                                  Aprovar
                                </Button>
                                <Button
                                  size="small"
                                  variant="contained"
                                  color="error"
                                  onClick={() => handleReject(complaint)}
                                >
                                  Rejeitar
                                </Button>
                              </>
                            )}
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Paginação da tabela */}
              {totalPages > 1 && (
                <Box
                  sx={{ display: "flex", justifyContent: "center", alignItems: "center", mt: 3 }}
                >
                  <Typography variant="body2" sx={{ mr: 2 }}>
                    Página {currentPage} de {totalPages}
                  </Typography>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(_, page) => setPage(page)}
                    color="primary"
                    showFirstButton
                    showLastButton
                  />
                </Box>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Modal de Detalhes */}
      <ComplaintDetailsModal
        open={modalOpen}
        onClose={handleCloseModal}
        complaint={modalComplaint}
        response={modalResponse}
        onResponseChange={setModalResponse}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </AdminLayout>
  );
};

export default ComplaintModeration;
