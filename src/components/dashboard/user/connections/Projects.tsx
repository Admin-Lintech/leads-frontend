import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { LocationOn, Schedule, Visibility, Warning } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { usePagination } from "@/hooks/usePagination";
import { getMyConnectionsPaginated } from "@/stores/project/projectAction";
import type { Job } from "@/models/job";
import CustomPagination from "@/components/common/CustomPagination";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { formatBudget } from "@/utils/budget";
import { formatConnectionDate } from "@/utils/dateFormat";
import ReportModal from "@/components/common/ReportModal";
import { useAppDispatch } from "@/stores";
import { openReportModal } from "@/stores/modal/reportModalSlice";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { getStateName } from "@/utils/states";
import type { CustomPalette } from "@/theme/palette";

export default function Projects() {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("recent");
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const {
    pageData: myConnections,
    totalPages,
    total: totalItems,
    isLoading: loading,
    error,
    updateFilters,
    setPage,
    nextPage,
    previousPage,
    page: currentPage,
  } = usePagination({
    key: "myConnections",
    fetchData: getMyConnectionsPaginated,
    limit: 10,
  });

  const dispatch = useAppDispatch();

  // Inicializar filtros e carregar conexões
  useEffect(() => {
    const sortParams = getSortParams(sortBy);
    updateFilters(sortParams);
  }, [sortBy]);

  const getSortParams = (sortBy: string) => {
    switch (sortBy) {
      case "recent":
        return { sort_by: "connected_at", order_by: "desc" };
      case "oldest":
        return { sort_by: "connected_at", order_by: "asc" };
      case "title":
        return { sort_by: "title", order_by: "asc" };
      case "budget":
        return { sort_by: "budget", order_by: "desc" };
      default:
        return { sort_by: "connected_at", order_by: "desc" };
    }
  };

  const groupProjectsByMonth = (projects: Job[]) => {
    const grouped: { [key: string]: Job[] } = {};

    projects.forEach((project) => {
      const dateField = (project as any).connected_at || project.created_at;
      const date = dayjs(dateField).locale("pt-br");
      const monthKey = date.format("MMMM [de] YYYY");

      if (!grouped[monthKey]) {
        grouped[monthKey] = [];
      }
      grouped[monthKey].push(project);
    });

    // Ordenar os meses (mais recente primeiro)
    const sortedKeys = Object.keys(grouped).sort((a, b) => {
      const dateA = new Date((grouped[a][0] as any).connected_at || grouped[a][0].created_at);
      const dateB = new Date((grouped[b][0] as any).connected_at || grouped[b][0].created_at);
      return dateB.getTime() - dateA.getTime();
    });

    const result: { [key: string]: Job[] } = {};
    sortedKeys.forEach((key) => {
      result[key] = grouped[key].sort((a, b) => {
        const dateA = new Date((a as any).connected_at || a.created_at);
        const dateB = new Date((b as any).connected_at || b.created_at);
        return dateB.getTime() - dateA.getTime();
      });
    });

    return result;
  };

  const groupedProjects = groupProjectsByMonth(myConnections);

  const handleSortChange = (event: any) => {
    setSortBy(event.target.value);
  };

  const toggleExpanded = (projectId: string) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength);
  };

  const handleReportProject = (projectId: string) => {
    dispatch(openReportModal({ jobId: Number(projectId) }));
  };

  const handleViewProject = (projectId: string) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId));
  };

  const getProjectTags = (project: Job) => {
    const tags = [];

    if (project.is_digital) {
      tags.push("Remoto");
    } else {
      tags.push("Presencial");
    }

    if (project.is_enterprise) {
      tags.push("🏢 Empresa");
    } else {
      tags.push("👤 Pessoa física");
    }

    // Adicionar tag da categoria
    if (project.freelancer_type?.name) {
      tags.push(project.freelancer_type.name);
    }

    if (project.selected_skills && project.selected_skills.length > 0) {
      const skillNames = project.selected_skills.slice(0, 2).map((skill: any) => skill.name);
      tags.push(...skillNames);
    }

    return tags;
  };

  const getFormattedDeadline = (deadline: string) => {
    const deadlineMap: Record<string, string> = {
      very_quick: "O mais rápido possível",
      next_fifteen_days: "15 dias",
      until_next_month: "1 mês",
      have_flexibility: "Flexível",
    };

    return deadlineMap[deadline] || deadline;
  };

  return (
    <Box
      sx={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "15px 16px",
      }}
    >
      {/* Header com filtros */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent={{ xs: "flex-start", md: "space-between" }}
        alignItems={{ xs: "flex-start", md: "center" }}
        sx={{ mb: 4, gap: "10px" }}
      >
        <Typography
          variant="h5"
          sx={{
            color: "#00214E",
            fontWeight: 700,
            fontSize: { xs: "1.25rem", md: "1.5rem" },
          }}
        >
          Projetos conectados ({totalItems})
        </Typography>

        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography
            variant="body2"
            sx={{
              color: "#00214E",
              fontSize: "14px",
            }}
          >
            Ordenar por
          </Typography>
          <FormControl size="small">
            <Select
              value={sortBy}
              onChange={handleSortChange}
              sx={{
                bgcolor: "#004AAD",
                color: "#fff",
                borderRadius: "20px",
                fontSize: "14px",
                fontWeight: 500,
                minWidth: { xs: 120, md: 150 },
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "& .MuiSelect-icon": {
                  color: "#fff",
                },
              }}
            >
              <MenuItem value="recent">Mais recentes</MenuItem>
              <MenuItem value="oldest">Mais antigos</MenuItem>
              <MenuItem value="title">Por título</MenuItem>
              <MenuItem value="budget">Por orçamento</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      {/* Estados de carregamento e erro */}
      {loading && (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress size={48} />
        </Box>
      )}

      {error && (
        <Alert
          severity="error"
          sx={{
            borderRadius: "12px",
            marginBottom: 3,
          }}
        >
          {error instanceof Error ? error.message : "Erro ao carregar conexões. Tente novamente."}
        </Alert>
      )}

      {/* Lista de projetos agrupados por mês */}
      {!loading && !error && myConnections.length > 0 && (
        <Box
          sx={{
            borderRadius: "18px",
            p: 0,
          }}
        >
          {Object.entries(groupedProjects).map(([month, projects]) => (
            <Box key={month} sx={{ mb: 4 }}>
              {/* Título do mês */}
              <Typography
                variant="h5"
                sx={{
                  color: "#004AAD",
                  fontWeight: 700,
                  fontSize: "1.5rem",
                  mb: 3,
                  textTransform: "capitalize",
                }}
              >
                {month}
              </Typography>

              {/* Projetos do mês */}
              <Stack spacing={3}>
                {projects.map((project) => (
                  <Card
                    key={project.id}
                    sx={{
                      border: "1px solid #B0C7E6",
                      borderRadius: "15px",
                      boxShadow: "none",
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      {/* Header */}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        sx={{ mb: 2 }}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontSize: "1.125rem",
                              fontWeight: 700,
                              color: "#00214E",
                              mb: 0.5,
                            }}
                          >
                            {project.title}
                          </Typography>
                          <Stack direction="row" alignItems="center" spacing={0.5}>
                            <LocationOn
                              sx={{
                                fontSize: "16px",
                                color: "#00214E",
                              }}
                            />
                            <Typography
                              variant="body2"
                              sx={{
                                fontSize: "12px",
                                fontWeight: 600,
                                color: "#00214E",
                              }}
                            >
                              {project.is_digital ? "Remoto" : "Presencial"}
                            </Typography>
                          </Stack>
                        </Box>

                        {/* Ações */}
                        <Stack direction="row" spacing={1}>
                          <IconButton
                            size="small"
                            onClick={() => handleViewProject(project.id.toString())}
                            sx={{ color: "#004AAD" }}
                            title="Visualizar"
                          >
                            <Visibility />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => {
                              if (!project.hasReporter) handleReportProject(project.id.toString());
                            }}
                            sx={{ color: project.hasReporter ? "rgba(244,67,54,0.6)" : "#F44336" }}
                            title={
                              project.hasReporter
                                ? "Você já fez uma denúncia para este projeto"
                                : "Reportar"
                            }
                            disabled={Boolean(project.hasReporter)}
                          >
                            <Warning />
                          </IconButton>
                        </Stack>
                      </Stack>

                      {/* Description */}
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#00214E",
                          fontSize: "14px",
                          fontWeight: 400,
                          lineHeight: 1.5,
                          mb: 2,
                        }}
                      >
                        {expandedProjects[project.id.toString()]
                          ? project.description
                          : truncateText(project.description)}
                        {project.description.length > 150 && (
                          <Button
                            size="small"
                            onClick={() => toggleExpanded(project.id.toString())}
                            sx={{
                              ml: 1,
                              textDecoration: "underline",
                              fontSize: "14px",
                              color: "#004AAD",
                              textTransform: "none",
                              p: 0,
                              minWidth: "auto",
                              "&:hover": {
                                backgroundColor: "transparent",
                              },
                            }}
                          >
                            {expandedProjects[project.id.toString()] ? "Recolher" : "Expandir"}
                          </Button>
                        )}
                      </Typography>

                      {/* Métricas do projeto */}
                      <Stack direction="row" spacing={3} sx={{ mb: 2 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Typography variant="body2" sx={{ color: "#00214E", fontWeight: 600 }}>
                            Orçamento:
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: (theme) => (theme.palette as CustomPalette).primary.green,
                              fontWeight: 700,
                            }}
                          >
                            {formatBudget(project.budget)}
                          </Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Typography variant="body2" sx={{ color: "#00214E", fontWeight: 600 }}>
                            Prazo:
                          </Typography>
                          <Typography variant="body2" sx={{ color: "#FF9800", fontWeight: 700 }}>
                            {getFormattedDeadline(project.deadline)}
                          </Typography>
                        </Box>
                      </Stack>

                      {/* Data de conexão */}
                      <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 2 }}>
                        <Schedule
                          sx={{
                            fontSize: "14px",
                            color: "#00214E",
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            fontSize: "12px",
                            color: "#00214E",
                          }}
                        >
                          Conectado em {formatConnectionDate(project)}
                        </Typography>
                      </Stack>

                      {/* Tags */}
                      <Stack
                        direction="row"
                        spacing={0.5}
                        flexWrap="wrap"
                        useFlexGap
                        sx={{ mb: 3 }}
                      >
                        {getProjectTags(project).map((tag, index) => (
                          <Chip
                            key={index}
                            label={tag}
                            size="small"
                            sx={{
                              bgcolor: "#004AAD",
                              color: "#fff",
                              fontSize: "12px",
                              height: 24,
                              borderRadius: "5px",
                              "& .MuiChip-label": {
                                px: 1,
                              },
                            }}
                          />
                        ))}
                      </Stack>

                      {/* Informações de Contato */}
                      <Box
                        sx={{
                          backgroundColor: "#F8FAFC",
                          borderRadius: "12px",
                          padding: "16px",
                          border: "1px solid #E2E8F0",
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          sx={{
                            color: "#004AAD",
                            fontWeight: 600,
                            fontSize: "14px",
                            mb: 2,
                          }}
                        >
                          Informações de Contato
                        </Typography>

                        <Stack spacing={1}>
                          {/* Nome */}
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography
                              variant="body2"
                              sx={{ color: "#00214E", fontWeight: 600, minWidth: "60px" }}
                            >
                              Nome:
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#00214E" }}>
                              {project.contact_name}
                            </Typography>
                          </Box>

                          {/* Telefone */}
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography
                              variant="body2"
                              sx={{ color: "#00214E", fontWeight: 600, minWidth: "60px" }}
                            >
                              Telefone:
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#00214E" }}>
                              {project.contact_phone}
                            </Typography>
                          </Box>

                          {/* E-mail */}
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography
                              variant="body2"
                              sx={{ color: "#00214E", fontWeight: 600, minWidth: "60px" }}
                            >
                              E-mail:
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#00214E" }}>
                              {project.contact_email}
                            </Typography>
                          </Box>

                          {/* Localização */}
                          {project.user && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Typography
                                variant="body2"
                                sx={{ color: "#00214E", fontWeight: 600, minWidth: "60px" }}
                              >
                                Localização:
                              </Typography>
                              <Typography variant="body2" sx={{ color: "#00214E" }}>
                                {(() => {
                                  const locationParts = [];
                                  console.log(project.user);
                                  /* if (project.user.address) locationParts.push(project.user.address); */
                                  if (project.user.city) locationParts.push(project.user.city);
                                  const stateName = project.user.state
                                    ? getStateName(project.user.state) || project.user.state
                                    : null;
                                  if (stateName) locationParts.push(stateName);
                                  /* if (project.user.postal_code) locationParts.push(project.user.postal_code); */
                                  return locationParts.length > 0
                                    ? locationParts.join(" - ")
                                    : "Não informado";
                                })()}
                              </Typography>
                            </Box>
                          )}
                        </Stack>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      )}

      {/* Empty state quando não há conexões */}
      {!loading && !error && myConnections.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            backgroundColor: "#E6EDF7",
            borderRadius: "18px",
            border: "1px solid #B0C7E6",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#001A3D",
              mb: 2,
              fontWeight: 600,
            }}
          >
            Você ainda não fez nenhuma conexão
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#00214E",
              mb: 3,
            }}
          >
            Explore projetos e faça suas primeiras conexões!
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate(DashboardRoutes.PUBLISHED_PROJECTS)}
            sx={{
              backgroundColor: "#004AAD",
              color: "#FFFFFF",
              fontWeight: 600,
              fontSize: "16px",
              padding: "12px 24px",
              borderRadius: "8px",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#003A8C",
              },
            }}
          >
            Explorar projetos
          </Button>
        </Box>
      )}

      {/* Paginação */}
      {!loading && !error && myConnections.length > 0 && totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            nextPage={nextPage}
            previousPage={previousPage}
            setPage={setPage}
            disabled={loading}
          />
        </Box>
      )}
      <ReportModal />
    </Box>
  );
}
