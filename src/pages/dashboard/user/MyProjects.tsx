import {
  Box,
  Typography,
  Stack,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LocationOn, Schedule, Visibility, ArrowBack, Warning } from "@mui/icons-material";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { PageTitle } from "@/components/projects/styles";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { usePagination } from "@/hooks/usePagination";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";
import { getMyJobsPaginated } from "@/stores/project/projectAction";
import type { Job } from "@/models/job";
import CustomPagination from "@/components/common/CustomPagination";
import { formatBudget } from "@/utils/budget";
import { formatDate } from "@/utils/dateFormat";
import ReportModal from "@/components/common/ReportModal";
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "@/stores";
import { createComplaint, mapReportModalDataToComplaintData, clearError } from "@/stores/complaint";
import { showToast, ToastSeverity } from "@/stores/toast";
import type { CustomPalette } from "@/theme/palette";

export default function MyProjects() {
  const navigate = useNavigate();
  const { goToProjects, resetHeader } = useHeaderTabs();
  const [sortBy, setSortBy] = useState("recent");
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const {
    pageData: myProjects,
    totalPages,
    isLoading: loading,
    error,
    updateFilters,
    setPage,
    nextPage,
    previousPage,
    page: currentPage,
  } = usePagination({
    key: "myProjects",
    fetchData: getMyJobsPaginated,
    limit: 10,
  });

  const dispatch = useAppDispatch();
  const { isSubmitting, error: complaintError } = useAppSelector((s) => s.complaint);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  useEffect(() => {
    goToProjects();

    return () => {
      resetHeader();
    };
  }, []);

  // Inicializar filtros e carregar projetos
  useEffect(() => {
    const sortParams = getSortParams(sortBy);
    updateFilters(sortParams);
  }, [sortBy]);

  const getSortParams = (sortBy: string) => {
    switch (sortBy) {
      case "recent":
        return { sort_by: "created_at", order_by: "desc" };
      case "oldest":
        return { sort_by: "created_at", order_by: "asc" };
      case "title":
        return { sort_by: "title", order_by: "asc" };
      case "budget":
        return { sort_by: "budget", order_by: "desc" };
      default:
        return { sort_by: "created_at", order_by: "desc" };
    }
  };

  const groupProjectsByMonth = (projects: Job[]) => {
    const grouped: { [key: string]: Job[] } = {};

    projects.forEach((project) => {
      const date = dayjs(project.created_at);
      const monthKey = date.format("MMMM [de] YYYY");

      if (!grouped[monthKey]) {
        grouped[monthKey] = [];
      }
      grouped[monthKey].push(project);
    });

    // Ordenar os meses (mais recente primeiro)
    const sortedKeys = Object.keys(grouped).sort((a, b) => {
      const dateA = dayjs(grouped[a][0].created_at);
      const dateB = dayjs(grouped[b][0].created_at);
      return dateB.valueOf() - dateA.valueOf();
    });

    const result: { [key: string]: Job[] } = {};
    sortedKeys.forEach((key) => {
      result[key] = grouped[key].sort((a, b) => {
        const dateA = dayjs(a.created_at);
        const dateB = dayjs(b.created_at);
        return dateB.valueOf() - dateA.valueOf();
      });
    });

    return result;
  };

  const groupedProjects = groupProjectsByMonth(myProjects);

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

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

  const handleReportProject = (projectId: string) => {
    setSelectedProjectId(Number(projectId));
    setReportModalOpen(true);
    dispatch(clearError());
  };

  const handleCloseReportModal = () => {
    setReportModalOpen(false);
    setSelectedProjectId(null);
    dispatch(clearError());
  };

  const handleReportSubmit = async (reportData: any) => {
    if (!selectedProjectId) return;
    const complaintData = mapReportModalDataToComplaintData(reportData);
    try {
      await dispatch(createComplaint({ jobPostId: selectedProjectId, complaintData })).unwrap();
      setReportModalOpen(false);
      setSelectedProjectId(null);
      dispatch(
        showToast({ message: "Denúncia enviada com sucesso!", severity: ToastSeverity.Success }),
      );
    } catch (err) {
      dispatch(showToast({ message: "Erro ao enviar denúncia", severity: ToastSeverity.Error }));
    }
  };

  const handleViewProject = (projectId: string) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId));
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const getProjectTags = (project: Job) => {
    const tags = [];

    if (project.is_digital) {
      tags.push("Remoto");
    } else {
      tags.push("Presencial");
    }

    // Para quem é o serviço
    if (project.is_enterprise) {
      tags.push("🏢 Empresa");
    } else {
      tags.push("👤 Pessoa física");
    }

    if (project.freelancer_type?.name) {
      tags.push(project.freelancer_type.name);
    }

    // skills principais (limitando a 2)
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
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px 16px",
        }}
      >
        <Box sx={{ mb: 2 }}>
          {" "}
          <Button
            variant="text"
            startIcon={<ArrowBack />}
            onClick={handleGoBack}
            sx={{
              color: (theme) => theme.palette.primary.main,
              textTransform: "none",
              fontSize: "16px",
              padding: 0,
              "&:hover": {
                backgroundColor: "transparent",
                textDecoration: "underline",
              },
            }}
          >
            Voltar para conexões
          </Button>
        </Box>
        {/* Header da página */}
        <Box sx={{ mb: 5 }}>
          <PageTitle>Projetos publicados</PageTitle>
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 400,
              color: "#00214E",
              textAlign: "left",
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
            }}
          >
            Gerencie todos os seus projetos publicados
          </Typography>
        </Box>

        {/* Header com filtros e botão */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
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
                  minWidth: 150,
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
            {error instanceof Error ? error.message : "Erro ao carregar projetos. Tente novamente."}
          </Alert>
        )}

        {/* Lista de projetos agrupados por mês */}
        {!loading && !error && myProjects.length > 0 && (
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
                            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
                              <Typography
                                variant="h6"
                                sx={{
                                  fontSize: "1.125rem",
                                  fontWeight: 700,
                                  color: "#001A3D",
                                }}
                              >
                                {project.title}
                              </Typography>
                            </Stack>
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
                                  fontSize: "14px",
                                  fontWeight: 500,
                                  color: "#00214E",
                                }}
                              >
                                {project.is_digital ? "Remoto" : "Presencial"}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontSize: "14px",
                                  fontWeight: 500,
                                  color: "#004AAD",
                                  ml: 1,
                                }}
                              >
                                • {project.is_enterprise ? "🏢 Empresa" : "👤 Pessoa física"}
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
                                if (!project.hasReporter)
                                  handleReportProject(project.id.toString());
                              }}
                              sx={{
                                color: project.hasReporter ? "rgba(244,67,54,0.6)" : "#F44336",
                              }}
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

                        {/* Date */}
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
                            Postado em {formatDate(project.created_at)}
                          </Typography>
                        </Stack>

                        {/* Tags */}
                        <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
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
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </Box>
            ))}
          </Box>
        )}

        {/* Empty state quando não há projetos */}
        {!loading && !error && myProjects.length === 0 && (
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
              Você ainda não publicou nenhum projeto
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#00214E",
                mb: 3,
              }}
            >
              Publique seu primeiro projeto e encontre os melhores profissionais!
            </Typography>
            <Button
              variant="contained"
              onClick={handleCreateProject}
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
              Publicar meu primeiro projeto
            </Button>
          </Box>
        )}

        {/* Paginação */}
        {!loading && !error && myProjects.length > 0 && totalPages > 1 && (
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
      </Box>
      <ReportModal
        open={reportModalOpen}
        onClose={handleCloseReportModal}
        onSubmit={handleReportSubmit}
        isSubmitting={isSubmitting}
        error={complaintError}
      />
    </DashboardLayout>
  );
}
