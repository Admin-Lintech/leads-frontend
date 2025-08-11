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
import { useAppDispatch } from "@/stores";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";
import { getMyJobs } from "@/stores/project/projectAction";
import type { Job } from "@/models/job";
import CustomPagination from "@/components/common/CustomPagination";

export default function MyProjects() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { goToProjects, resetHeader } = useHeaderTabs();
  const [sortBy, setSortBy] = useState("recent");
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});
  const [myProjects, setMyProjects] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Estados de paginação
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [perPage] = useState(10);

  useEffect(() => {
    goToProjects();

    return () => {
      resetHeader();
    };
  }, []);

  // Carregar projetos do usuário
  useEffect(() => {
    loadMyProjects();
  }, [currentPage, sortBy]);

  const loadMyProjects = async () => {
    try {
      setLoading(true);
      setError(null);

      // Mapear sortBy para parâmetros da API
      const sortParams = getSortParams(sortBy);

      const result = await dispatch(
        getMyJobs({
          page: currentPage,
          per_page: perPage,
          ...sortParams,
        })
      ).unwrap();

      setMyProjects(result.data);
      setTotalPages(result.last_page);
      setTotalItems(result.total);
    } catch (err: any) {
      console.error("Erro ao carregar meus projetos:", err);
      setError(err || "Erro ao carregar projetos. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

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
      const date = new Date(project.created_at);
      const monthKey = date.toLocaleDateString("pt-BR", {
        year: "numeric",
        month: "long",
      });

      if (!grouped[monthKey]) {
        grouped[monthKey] = [];
      }
      grouped[monthKey].push(project);
    });

    // Ordenar os meses (mais recente primeiro)
    const sortedKeys = Object.keys(grouped).sort((a, b) => {
      const dateA = new Date(grouped[a][0].created_at);
      const dateB = new Date(grouped[b][0].created_at);
      return dateB.getTime() - dateA.getTime();
    });

    const result: { [key: string]: Job[] } = {};
    sortedKeys.forEach((key) => {
      result[key] = grouped[key].sort((a, b) => {
        const dateA = new Date(a.created_at);
        const dateB = new Date(b.created_at);
        return dateB.getTime() - dateA.getTime();
      });
    });

    return result;
  };

  const groupedProjects = groupProjectsByMonth(myProjects);

  const handleSortChange = (event: any) => {
    setSortBy(event.target.value);
    setCurrentPage(1); // Resetar para página 1 quando mudar ordenação
  };

  // Funções de paginação
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleSetPage = (page: number) => {
    setCurrentPage(page);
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
    // TODO: Implementar reporte de projeto
    console.log("Reportar projeto:", projectId);
  };

  const handleViewProject = (projectId: string) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId));
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  // Função para formatar data
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date
      .toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
      .replace(",", " às");
  };

  // Função para formatar orçamento
  const formatBudget = (budget: string | number) => {
    const numericBudget = typeof budget === "string" ? parseFloat(budget) : budget;
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(numericBudget);
  };

  // Função para obter as tags do projeto
  const getProjectTags = (project: Job) => {
    const tags = [];

    // Adicionar tag de localização
    if (project.is_digital) {
      tags.push("Remoto");
    } else {
      tags.push("Presencial");
    }

    // Adicionar tag da categoria
    if (project.freelancer_type?.name) {
      tags.push(project.freelancer_type.name);
    }

    // Adicionar algumas skills principais (limitando a 3)
    if (project.selected_skills && project.selected_skills.length > 0) {
      const skillNames = project.selected_skills.slice(0, 2).map((skill) => skill.name);
      tags.push(...skillNames);
    }

    return tags;
  };

  // Função para obter deadline formatado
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
          {/* Reduzido de mb: 4 para mb: 2 */}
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
            {error}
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
                              onClick={() => handleReportProject(project.id.toString())}
                              sx={{ color: "#F44336" }}
                              title="Reportar"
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
                            <Typography variant="body2" sx={{ color: "#4CAF50", fontWeight: 700 }}>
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
              nextPage={handleNextPage}
              previousPage={handlePreviousPage}
              setPage={handleSetPage}
              disabled={loading}
            />
          </Box>
        )}
      </Box>
    </DashboardLayout>
  );
}
