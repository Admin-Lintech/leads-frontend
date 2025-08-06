import { useEffect, useCallback } from "react";
import {
  Box,
  Typography,
  Stack,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { PageTitle } from "@/components/projects/styles";
import { useAppDispatch, useAppSelector } from "@/stores";
import {
  fetchPublishedProjects,
  setSorting,
  setCurrentPage,
} from "@/stores/publishedProjects/publishedProjectsSlice";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import ProjectCard from "@/components/projects/ProjectCard";
import SortDropdown from "@/components/projects/SortDropdown";
import ProjectFilters from "@/components/projects/ProjectFilters";
import { useProjectFilters } from "@/hooks/useProjectFilters";
import CustomPagination from "@/components/common/CustomPagination";
import { useDebounce } from "@/utils/useDebounce";

export default function PublishedProjects() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  // Estados do Redux
  const {
    projects,
    loading,
    error,
    currentPage,
    totalPages,
    totalProjects,
    sortBy,
    orderBy,
    perPage,
  } = useAppSelector((state) => state.publishedProjects);

  const { filters, updateFilters, filtersToApiParams } = useProjectFilters();

  // Função para buscar projetos com filtros
  const fetchProjectsWithFilters = useCallback(() => {
    const apiParams = filtersToApiParams();
    dispatch(fetchPublishedProjects({
      page: currentPage,
      per_page: perPage,
      sort_by: sortBy,
      order_by: orderBy,
      ...apiParams,
    }));
  }, [dispatch, currentPage, perPage, sortBy, orderBy, filtersToApiParams]);

  // Debounce para a busca por filtros (500ms de delay)
  const debouncedFetchProjects = useDebounce(fetchProjectsWithFilters, 500);

  // Carregar projetos na inicialização e quando parâmetros mudarem
  useEffect(() => {
    fetchProjectsWithFilters();
  }, [fetchProjectsWithFilters]);

  // Executar busca com debounce quando os filtros mudarem
  useEffect(() => {
    debouncedFetchProjects();
  }, [filters, debouncedFetchProjects]);

  // Função para alterar ordenação
  const handleSortChange = (newSortBy: "created_at" | "title" | "budget", newOrderBy: "asc" | "desc") => {
    dispatch(setSorting({ sortBy: newSortBy, orderBy: newOrderBy }));
  };

  // Função para alterar página
  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
    // Scroll suave para o topo
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Função para navegar para detalhes do projeto
  const handleViewDetails = (projectId: number) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId.toString()));
  };

  // Função para navegar para criar projeto
  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

  // Função para alterar filtros
  const handleFiltersChange = (newFilters: typeof filters) => {
    updateFilters(newFilters);
    // Reset para primeira página ao alterar filtros
    if (currentPage !== 1) {
      dispatch(setCurrentPage(1));
    }
    console.log("Filtros alterados:", newFilters);
  };

  // Renderizar conteúdo principal
  const renderContent = () => {
    if (loading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress size={48} />
        </Box>
      );
    }

    if (error) {
      return (
        <Alert 
          severity="error" 
          sx={{ 
            borderRadius: "12px",
            marginBottom: 3 
          }}
        >
          {error}
        </Alert>
      );
    }

    if (projects.length === 0) {
      return (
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
              fontWeight: 600 
            }}
          >
            Nenhum projeto publicado ainda
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: "#00214E",
              mb: 3 
            }}
          >
            Quando você publicar seus primeiros projetos, eles aparecerão aqui.
          </Typography>
        </Box>
      );
    }

    // Verificar se há projetos após filtragem (agora feita pela API)
    if (projects.length === 0) {
      return (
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
              fontWeight: 600 
            }}
          >
            Nenhum projeto encontrado
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: "#00214E",
              mb: 3 
            }}
          >
            Tente ajustar os filtros para encontrar projetos relevantes.
          </Typography>
        </Box>
      );
    }

    return (
      <Stack spacing={3}>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onViewDetails={() => handleViewDetails(project.id)}
          />
        ))}
      </Stack>
    );
  };

  return (
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1536px",
          margin: "0 auto",
          padding: "40px 16px",
        }}
      >
        {/* Header da página */}
        <Box sx={{ mb: 5 }}>
          <PageTitle>Encontre o projeto perfeito para você!</PageTitle>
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
            Filtre os melhores projetos e conecte-se!
          </Typography>
        </Box>

        {/* Header com filtros */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 4 }}
        >
          <SortDropdown
            sortBy={sortBy}
            orderBy={orderBy}
            onSortChange={handleSortChange}
          />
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
            Publicar projeto
          </Button>
        </Stack>

        {/* Layout principal com filtros e conteúdo */}
        <Stack direction="row" spacing={3} alignItems="flex-start">
          <ProjectFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
          />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            {renderContent()}

            {/* Paginação personalizada */}
            {totalPages > 1 && !loading && !error && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                <CustomPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  disabled={loading}
                />
              </Box>
            )}

            {!loading && !error && totalProjects > 0 && (
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  textAlign: "center",
                  mt: 2,
                  color: "#00214E",
                  fontSize: "14px",
                }}
              >
                Mostrando {projects.length} de {totalProjects} projetos
              </Typography>
            )}
          </Box>
        </Stack>
      </Box>
    </DashboardLayout>
  );
}
