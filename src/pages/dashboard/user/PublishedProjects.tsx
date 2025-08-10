import { Box, Typography, Stack, CircularProgress, Alert, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { PageTitle } from "@/components/projects/styles";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import ProjectCard from "@/components/projects/ProjectCard";
import SortDropdown from "@/components/projects/SortDropdown";
import ProjectFilters from "@/components/projects/ProjectFilters";
import CustomPagination from "@/components/common/CustomPagination";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import type { FreelancerType } from "@/models/freelancerType";
import { getFreelancerTypes } from "@/api/freelancerTypesApi";
import { getPublishedProjects } from "@/api/publishedProjectsApi";

export default function PublishedProjects() {
  const navigate = useNavigate();
  const [freelancerTypes, setFreelancerTypes] = useState<FreelancerType[]>([]);

  const {
    pageData: projects,
    totalPages,
    total: totalProjects,
    isLoading: loading,
    isError,
    error,
    updateFilters,
    filters,
    setPage,
    nextPage,
    previousPage,
    page: currentPage,
  } = usePagination({
    key: "publishedProjects",
    fetchData: getPublishedProjects,
  });

  // Debounce para atualizar filtros
  const debouncedUpdateFilters = useDebounce((filters: IProjectFilters) => {
    updateFilters(filters);
  }, 300);

  useEffect(() => {
    updateFilters({});
    
    // Buscar freelancer types
    const fetchFreelancerTypes = async () => {
      try {
        const types = await getFreelancerTypes();
        setFreelancerTypes(types);
      } catch (error) {
        console.error("Erro ao buscar tipos de freelancer:", error);
        // Definir array vazio em caso de erro
        setFreelancerTypes([]);
      }
    };

    fetchFreelancerTypes();
  }, []);

  const handleSortChange = (
    newSortBy: IProjectFilters["sortBy"],
    newOrderBy: IProjectFilters["orderBy"]
  ) => {
    debouncedUpdateFilters({
      ...(filters as IProjectFilters),
      sortBy: newSortBy,
      orderBy: newOrderBy,
    });
  };

  const handleFiltersChange = (newFilters: IProjectFilters) => {
    debouncedUpdateFilters(newFilters);
  };

  const handleViewDetails = (projectId: number) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId.toString()));
  };

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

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
            marginBottom: 3,
          }}
        >
          {error}
        </Alert>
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
              fontWeight: 600,
            }}
          >
            Nenhum projeto encontrado
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#00214E",
              mb: 3,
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
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <SortDropdown
            sortBy={filters?.sortBy}
            orderBy={filters?.orderBy}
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
            filters={filters as IProjectFilters}
            onFiltersChange={handleFiltersChange}
            freelancerTypes={freelancerTypes}
          />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            {renderContent()}

            {totalPages > 1 && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                <CustomPagination
                  disabled={loading || projects.length < 5}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  nextPage={nextPage}
                  previousPage={previousPage}
                  setPage={setPage}
                />
              </Box>
            )}

            {!loading && !isError && totalProjects > 0 && (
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
