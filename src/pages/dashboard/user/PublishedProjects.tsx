import { Box, Typography, Stack, CircularProgress, Alert, Button } from "@mui/material";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { PageTitle } from "@/components/projects/styles";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import ProjectCard from "@/components/projects/ProjectCard";
import SortDropdown from "@/components/projects/SortDropdown";
import ProjectFilters from "@/components/projects/ProjectFilters";
import CustomPagination from "@/components/common/CustomPagination";
import LocationBanner from "@/components/location/LocationBanner";
import { usePagination } from "@/hooks/usePagination";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import { useAppSelector } from "@/stores";
import { getPublishedProjects } from "@/stores/project/projectAction";
import ReportModal from "@/components/common/ReportModal";

export default function PublishedProjects() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const freelancerTypes = useAppSelector((state) => state.project.freelancerTypes);
  const user = useAppSelector((state) => state.auth.user);

  const shouldShowLocationBanner = !user?.postal_code;

  const {
    pageData: projects,
    totalPages,
    total: totalProjects,
    isLoading: loading,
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

  useEffect(() => {
    // Verificar se há keywords vindas da busca do header ou do query parameter
    const searchKeywords = location.state?.searchKeywords || searchParams.get('searchKeywords');
    const categoriesFromState = location.state?.categories;
    const categoriesFromParams = searchParams.get('categories');
    
    let categories: number[] = [];
    if (categoriesFromState) {
      categories = categoriesFromState;
    } else if (categoriesFromParams) {
      const categoryId = parseInt(categoriesFromParams, 10);
      if (!isNaN(categoryId)) {
        categories = [categoryId];
      }
    }
    
    if (searchKeywords || categories.length > 0) {
      updateFilters({ 
        keywords: searchKeywords || '',
        categories: categories
      });
      window.history.replaceState({}, document.title);
    }
  }, [freelancerTypes, searchParams]);

  const handleSortChange = (
    newSortBy: IProjectFilters["sortBy"],
    newOrderBy: IProjectFilters["orderBy"]
  ) => {
    updateFilters({
      ...(filters as IProjectFilters),
      sortBy: newSortBy,
      orderBy: newOrderBy,
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleFiltersChange = (newFilters: IProjectFilters) => {
    updateFilters(newFilters);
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
        <Box 
          display="flex" 
          justifyContent="center" 
          alignItems="center" 
          minHeight={{ xs: "200px", md: "400px" }}
          sx={{ px: { xs: 1, md: 0 } }}
        >
          <CircularProgress 
            size={48}
            sx={{
              width: { xs: "36px !important", md: "48px !important" },
              height: { xs: "36px !important", md: "48px !important" },
            }}
          />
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
            mx: { xs: 1, md: 0 },
            fontSize: { xs: "0.875rem", md: "1rem" },
          }}
        >
          {error instanceof Error ? error.message : "Erro ao carregar projetos. Tente novamente."}
        </Alert>
      );
    }

    if (projects.length === 0) {
      return (
        <Box
          sx={{
            textAlign: "center",
            py: { xs: 4, md: 8 },
            mx: { xs: 1, md: 0 },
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
              fontSize: { xs: "1.1rem", md: "1.25rem" },
            }}
          >
            Nenhum projeto encontrado
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: "#00214E", 
              mb: 3,
              fontSize: { xs: "0.875rem", md: "1rem" },
              px: { xs: 2, md: 0 },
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
          width: "100%",
          margin: "0 auto",
          padding: { xs: "20px 8px", sm: "30px 12px", md: "40px 16px" },
          boxSizing: "border-box",
        }}
      >
        {/* Header da página */}
        <Box sx={{ mb: { xs: 3, md: 5 } }}>
          <PageTitle
            sx={{
              fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
              textAlign: { xs: "center", md: "left" },
              mb: { xs: 1, md: 2 },
            }}
          >
            Encontre o projeto perfeito para você!
          </PageTitle>
          <Typography
            sx={{
              fontSize: { xs: "16px", sm: "18px", md: "20px" },
              fontWeight: 400,
              color: "#00214E",
              textAlign: { xs: "center", md: "left" },
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
              px: { xs: 1, md: 0 },
            }}
          >
            Filtre os melhores projetos e conecte-se!
          </Typography>
        </Box>

        {/* Banner de localização - mostrar apenas se o usuário não tem coordenadas */}
        {shouldShowLocationBanner && <LocationBanner />}

        {/* Header com filtros */}
        <Stack 
          direction={{ xs: "column", sm: "row" }} 
          justifyContent="space-between" 
          alignItems={{ xs: "stretch", sm: "center" }} 
          spacing={{ xs: 2, sm: 0 }}
          sx={{ mb: { xs: 3, md: 4 } }}
        >
          <SortDropdown
            sortBy={filters?.sortBy}
            orderBy={filters?.orderBy}
            onSortChange={handleSortChange}
          />
          <Button
            variant="contained"
            onClick={handleCreateProject}
            sx={{
              backgroundColor: "secondary.main",
              color: "#FFFFFF",
              fontWeight: 600,
              fontSize: { xs: "14px", md: "16px" },
              padding: { xs: "10px 20px", md: "12px 24px" },
              borderRadius: "8px",
              textTransform: "none",
              width: { xs: "100%", sm: "auto" },
              "&:hover": {
                backgroundColor: "#003A8C",
              },
            }}
          >
            Publicar projeto
          </Button>
        </Stack>

        {/* Layout principal com filtros e conteúdo */}
        <Stack 
          direction={{ xs: "column", lg: "row" }} 
          spacing={{ xs: 3, lg: 3 }} 
          alignItems="flex-start"
          sx={{
            "& > *": {
              width: { xs: "100%", lg: "auto" },
            },
          }}
        >
          <Box
            sx={{
              width: { xs: "100%", lg: "300px" },
              maxWidth: { xs: "100%", lg: "300px" },
              flexShrink: 0,
              order: { xs: 1, lg: 1 },
              boxSizing: "border-box",
            }}
          >
            <ProjectFilters
              filters={filters as IProjectFilters}
              onFiltersChange={handleFiltersChange}
              freelancerTypes={freelancerTypes}
            />
          </Box>

          <Box 
            sx={{ 
              flex: 1, 
              minWidth: 0,
              width: { xs: "100%", lg: "auto" },
              maxWidth: "100%",
              order: { xs: 2, lg: 2 },
              boxSizing: "border-box",
            }}
          >
            {renderContent()}

            {totalPages > 1 && (
              <Box 
                sx={{ 
                  display: "flex", 
                  justifyContent: "center", 
                  mt: { xs: 3, md: 5 },
                  px: { xs: 1, md: 0 },
                }}
              >
                <CustomPagination
                  disabled={loading}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  nextPage={() => {
                    nextPage();
                    scrollToTop();
                  }}
                  previousPage={() => {
                    previousPage();
                    scrollToTop();
                  }}
                  setPage={(page) => {
                    setPage(page);
                    scrollToTop();
                  }}
                />
              </Box>
            )}

            {projects.length > 0 && (
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  textAlign: "center",
                  mt: 2,
                  color: "#00214E",
                  fontSize: { xs: "12px", md: "14px" },
                  px: { xs: 1, md: 0 },
                }}
              >
                Mostrando {Math.min((currentPage - 1) * 10 + projects.length, totalProjects)} de {totalProjects} projetos
              </Typography>
            )}
          </Box>
        </Stack>

        {/* Modal de Denúncia */}
        <ReportModal />
      </Box>
    </DashboardLayout>
  );
}
