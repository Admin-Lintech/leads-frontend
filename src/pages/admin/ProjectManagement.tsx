import React, { useState, useEffect } from "react";
import AdminLayout from "@/layouts/AdminLayout";
import { usePagination } from "@/hooks/usePagination";
import { fetchJobsAdmin, deleteJobAdmin, fetchJobDetailsAdmin } from "@/stores/admin/adminJobsActions";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Pagination,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TableSortLabel,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { Delete, Search, ExpandMore, FilterList, Visibility } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../stores";
import { showToast, ToastSeverity } from "../../stores/toast";
import ConfirmationModal from "../../components/common/ConfirmationModal";
import JobDetailsModal from "../../components/admin/JobDetailsModal";
import type { Job } from "@/models/job";
import type User from "@/models/user";

const ProjectManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { freelancerTypes } = useAppSelector((state) => state.project);

  // Estados dos filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [creatorName, setCreatorName] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [orderBy, setOrderBy] = useState<"asc" | "desc">("desc");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [isDigital, setIsDigital] = useState<string>("");
  const [freelancerTypeId, setFreelancerTypeId] = useState<string>("");
  const [experience, setExperience] = useState<string>("");
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  // Estados para modal de confirmação
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Estados para modal de detalhes
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [jobDetails, setJobDetails] = useState<any>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // Buscar freelancer types ao carregar o componente
  useEffect(() => {
    if (freelancerTypes.length === 0) {
      // Se não estiver carregado no estado global, pode precisar buscar
      // Mas como é usado em outras partes, provavelmente já está carregado
    }
  }, [freelancerTypes]);

  const {
    pageData: jobs,
    isLoading: loading,
    totalPages,
    page: currentPage,
    setPage,
    updateFilters,
    deleteItems,
  } = usePagination({
    key: "adminJobs",
    fetchData: fetchJobsAdmin,
    limit: 15,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const filters: any = {
      search: searchTerm || undefined,
      creator_name: creatorName || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      order_by: sortBy,
      sort_by: orderBy,
      budget_min: budgetMin ? parseFloat(budgetMin) : undefined,
      budget_max: budgetMax ? parseFloat(budgetMax) : undefined,
      is_digital: isDigital === "true" ? true : isDigital === "false" ? false : undefined,
      freelancer_type_id: freelancerTypeId ? parseInt(freelancerTypeId) : undefined,
      experience: experience || undefined,
    };

    updateFilters(filters);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setCreatorName("");
    setDateFrom("");
    setDateTo("");
    setBudgetMin("");
    setBudgetMax("");
    setIsDigital("");
    setFreelancerTypeId("");
    setExperience("");
    setSortBy("created_at");
    setOrderBy("desc");

    updateFilters({
      order_by: "created_at",
      sort_by: "desc",
    });
  };

  const handleSort = (column: string) => {
    const isCurrentColumn = sortBy === column;
    const newOrder = isCurrentColumn && orderBy === "desc" ? "asc" : "desc";

    setSortBy(column);
    setOrderBy(newOrder);

    const filters: any = {
      search: searchTerm || undefined,
      creator_name: creatorName || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      order_by: column,
      sort_by: newOrder,
      budget_min: budgetMin ? parseFloat(budgetMin) : undefined,
      budget_max: budgetMax ? parseFloat(budgetMax) : undefined,
      is_digital: isDigital === "true" ? true : isDigital === "false" ? false : undefined,
      freelancer_type_id: freelancerTypeId ? parseInt(freelancerTypeId) : undefined,
      experience: experience || undefined,
    };

    updateFilters(filters);
  };

  const handlePageChange = (page: number) => {
    setPage(page);
  };

  const handleDeleteJob = async (id: number) => {
    setJobToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDeleteJob = async () => {
    if (!jobToDelete) return;

    try {
      setIsDeleting(true);
      await dispatch(deleteJobAdmin(jobToDelete)).unwrap();
      deleteItems((job) => job.id === jobToDelete);
      dispatch(
        showToast({
          message: "Projeto excluído com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao excluir projeto",
          severity: ToastSeverity.Error,
        })
      );
    } finally {
      setIsDeleting(false);
      setDeleteModalOpen(false);
      setJobToDelete(null);
    }
  };

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setDeleteModalOpen(false);
      setJobToDelete(null);
    }
  };

  const handleViewJobDetails = async (jobId: number) => {
    try {
      setLoadingDetails(true);
      setDetailsModalOpen(true);
      const details = await dispatch(fetchJobDetailsAdmin(jobId)).unwrap();
      setJobDetails(details);
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao carregar detalhes do projeto",
          severity: ToastSeverity.Error,
        })
      );
      setDetailsModalOpen(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleCloseDetailsModal = () => {
    if (!loadingDetails) {
      setDetailsModalOpen(false);
      setJobDetails(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Gerenciamento de Projetos
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Gerencie todos os projetos da plataforma
        </Typography>
      </Box>

      {/* Filtros */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <FilterList color="action" />
            <Typography variant="h6" component="h2">
              Filtros de Busca
            </Typography>
            <Chip
              label={filtersExpanded ? "Ocultar Filtros Avançados" : "Mostrar Filtros Avançados"}
              onClick={() => setFiltersExpanded(!filtersExpanded)}
              variant="outlined"
              size="small"
            />
          </Box>

          <Box component="form" onSubmit={handleSearch}>
            {/* Filtros básicos - sempre visíveis */}
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 3 }}>
              <Box sx={{ flex: 1, minWidth: "250px" }}>
                <TextField
                  fullWidth
                  label="Buscar por título/descrição"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Digite palavras-chave..."
                  variant="outlined"
                  InputProps={{
                    startAdornment: <Search sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "250px" }}>
                <TextField
                  fullWidth
                  label="Buscar por nome do criador"
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  placeholder="Nome ou email do criador..."
                  variant="outlined"
                />
              </Box>
              <Box sx={{ display: "flex", alignItems: "end", gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Search />}
                  sx={{ height: "56px", px: 3 }}
                >
                  Buscar
                </Button>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleClearFilters}
                  sx={{ height: "56px", px: 3 }}
                >
                  Limpar
                </Button>
              </Box>
            </Box>

            {/* Filtros avançados - expansíveis */}
            <Accordion
              expanded={filtersExpanded}
              onChange={() => setFiltersExpanded(!filtersExpanded)}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="subtitle1">Filtros Avançados</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  {/* Linha 1 - Datas */}
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                    <Box sx={{ flex: 1, minWidth: "200px" }}>
                      <TextField
                        fullWidth
                        label="Data de criação (início)"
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
                        label="Data de criação (fim)"
                        type="date"
                        value={dateTo}
                        onChange={(e) => setDateTo(e.target.value)}
                        variant="outlined"
                        InputLabelProps={{ shrink: true }}
                      />
                    </Box>
                  </Box>

                  {/* Linha 2 - Orçamento */}
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                    <Box sx={{ flex: 1, minWidth: "200px" }}>
                      <TextField
                        fullWidth
                        label="Orçamento mínimo"
                        type="number"
                        value={budgetMin}
                        onChange={(e) => setBudgetMin(e.target.value)}
                        placeholder="0.00"
                        variant="outlined"
                        inputProps={{ min: 0, step: "0.01" }}
                        InputProps={{
                          startAdornment: "R$",
                        }}
                      />
                    </Box>
                    <Box sx={{ flex: 1, minWidth: "200px" }}>
                      <TextField
                        fullWidth
                        label="Orçamento máximo"
                        type="number"
                        value={budgetMax}
                        onChange={(e) => setBudgetMax(e.target.value)}
                        placeholder="0.00"
                        variant="outlined"
                        inputProps={{ min: 0, step: "0.01" }}
                        InputProps={{
                          startAdornment: "R$",
                        }}
                      />
                    </Box>
                  </Box>

                  {/* Linha 3 - Categorias e tipos */}
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                    <Box sx={{ flex: 1, minWidth: "200px" }}>
                      <FormControl fullWidth variant="outlined">
                        <InputLabel>Tipo de Freelancer</InputLabel>
                        <Select
                          value={freelancerTypeId}
                          onChange={(e) => setFreelancerTypeId(e.target.value)}
                          label="Tipo de Freelancer"
                        >
                          <MenuItem value="">Todos os tipos</MenuItem>
                          {freelancerTypes.map((type) => (
                            <MenuItem key={type.id} value={type.id.toString()}>
                              {type.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                    <Box sx={{ flex: 1, minWidth: "200px" }}>
                      <FormControl fullWidth variant="outlined">
                        <InputLabel>Serviço Digital</InputLabel>
                        <Select
                          value={isDigital}
                          onChange={(e) => setIsDigital(e.target.value)}
                          label="Serviço digital"
                        >
                          <MenuItem value="">Todos</MenuItem>
                          <MenuItem value="true">Apenas digitais</MenuItem>
                          <MenuItem value="false">Apenas presenciais</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                    <Box sx={{ flex: 1, minWidth: "200px" }}>
                      <FormControl fullWidth variant="outlined">
                        <InputLabel>Experiência</InputLabel>
                        <Select
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          label="Experiência"
                        >
                          <MenuItem value="">Qualquer nível</MenuItem>
                          <MenuItem value="junior">Júnior</MenuItem>
                          <MenuItem value="pleno">Pleno</MenuItem>
                          <MenuItem value="senior">Sênior</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                  </Box>
                </Box>
              </AccordionDetails>
            </Accordion>
          </Box>
        </CardContent>
      </Card>

      {/* Tabela de Projetos */}
      <Card>
        <CardContent>
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: "grey.50" }}>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("id")}
                      >
                        <TableSortLabel
                          active={sortBy === "id"}
                          direction={sortBy === "id" ? orderBy : "asc"}
                        >
                          ID
                        </TableSortLabel>
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("title")}
                      >
                        <TableSortLabel
                          active={sortBy === "title"}
                          direction={sortBy === "title" ? orderBy : "asc"}
                        >
                          Título
                        </TableSortLabel>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Criador</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Tipo Fr.</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Digital</TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("budget")}
                      >
                        <TableSortLabel
                          active={sortBy === "budget"}
                          direction={sortBy === "budget" ? orderBy : "asc"}
                        >
                          Orçamento
                        </TableSortLabel>
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("experiencie")}
                      >
                        <TableSortLabel
                          active={sortBy === "experiencie"}
                          direction={sortBy === "experiencie" ? orderBy : "asc"}
                        >
                          Experiência
                        </TableSortLabel>
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("created_at")}
                      >
                        <TableSortLabel
                          active={sortBy === "created_at"}
                          direction={sortBy === "created_at" ? orderBy : "asc"}
                        >
                          Data de Criação
                        </TableSortLabel>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Ações</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {jobs.map((job: Job & { user: User }) => (
                      <TableRow key={job.id} hover>
                        <TableCell>#{job.id}</TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              {job.title}
                            </Typography>
                            {job.description && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: "block", mt: 0.5 }}
                              >
                                {job.description.length > 50
                                  ? `${job.description.substring(0, 50)}...`
                                  : job.description}
                              </Typography>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" fontWeight={500}>
                              {job.user?.name || "N/A"}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {job.user?.email || ""}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={job.freelancer_type?.name || "N/A"}
                            size="small"
                            variant="outlined"
                            color="primary"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={job.is_digital ? "Digital" : "Presencial"}
                            size="small"
                            color={job.is_digital ? "success" : "default"}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600} color="success.main">
                            {job.budget
                              ? `R$ ${Number(job.budget).toLocaleString("pt-BR", {
                                  minimumFractionDigits: 2,
                                })}`
                              : "N/A"}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={
                              job.experiencie === "assistant" ? "Assistente" :
                              job.experiencie === "junior" ? "Júnior" :
                              job.experiencie === "mid" ? "Pleno" :
                              job.experiencie === "senior" ? "Sênior" :
                              job.experiencie === "all" ? "Todos" :
                              "N/A"
                            }
                            size="small"
                            variant="outlined"
                            color={
                              job.experiencie === "senior" ? "error" : 
                              job.experiencie === "mid" ? "warning" : 
                              job.experiencie === "junior" ? "info" :
                              "default"
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{formatDate(job.created_at)}</Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <IconButton
                              onClick={() => handleViewJobDetails(job.id)}
                              color="primary"
                              size="small"
                              title="Ver detalhes"
                            >
                              <Visibility fontSize="small" />
                            </IconButton>
                            <IconButton
                              onClick={() => handleDeleteJob(job.id)}
                              color="error"
                              size="small"
                              title="Excluir"
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Paginação */}
              {totalPages > 1 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: 3,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Mostrando {Math.min((currentPage - 1) * 15 + 1, jobs.length)} até{" "}
                    {Math.min(currentPage * 15, jobs.length)} de {jobs.length} resultados na página
                    atual
                  </Typography>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(_, page) => handlePageChange(page)}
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

      {/* Modal de Confirmação de Exclusão */}
      <ConfirmationModal
        open={deleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={confirmDeleteJob}
        title="Excluir Projeto"
        message="Tem certeza que deseja excluir este projeto? Esta ação não pode ser desfeita e todos os dados do projeto serão removidos permanentemente."
        confirmText="Excluir"
        cancelText="Cancelar"
        isLoading={isDeleting}
        variant="danger"
      />

      {/* Modal de Detalhes do Projeto */}
      <JobDetailsModal
        open={detailsModalOpen}
        onClose={handleCloseDetailsModal}
        jobDetails={jobDetails}
        loading={loadingDetails}
      />
    </AdminLayout>
  );
};

export default ProjectManagement;
