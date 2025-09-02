import { Box, Typography, Stack, CircularProgress, Alert, Button } from "@mui/material";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { PageTitle } from "@/components/projects/styles";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import ProjectCard from "@/components/projects/ProjectCard";
import SortDropdown from "@/components/projects/SortDropdown";
import ProjectFilters from "@/components/projects/ProjectFilters";
import CustomPagination from "@/components/common/CustomPagination";
import ReportModal from "@/components/common/ReportModal";
import LocationBanner from "@/components/location/LocationBanner";
import { usePagination } from "@/hooks/usePagination";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import { useAppSelector, useAppDispatch } from "@/stores";
import { getPublishedProjects } from "@/stores/project/projectAction";
import { createComplaint, mapReportModalDataToComplaintData, clearError } from "@/stores/complaint";
import { showToast, ToastSeverity } from "@/stores/toast";

export default function PublishedProjects() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const freelancerTypes = useAppSelector((state) => state.project.freelancerTypes);
  const { isSubmitting, error: complaintError } = useAppSelector((state) => state.complaint);
  const user = useAppSelector((state) => state.auth.user);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const hasInitialized = useRef(false);

  const shouldShowLocationBanner = !user?.latitude || !user?.longitude;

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

  useEffect(() => {
    // prevenir execução múltipla
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    // Verificar se há keywords vindas da busca do header ou do query parameter
    const searchKeywords = location.state?.searchKeywords || searchParams.get('searchKeywords');
    const categories = location.state?.categories;
    if (searchKeywords || categories) {
      // Aplicar os filtros com as keywords e categorias da busca
      updateFilters({ 
        keywords: searchKeywords || '',
        categories: categories || []
      });
      // Limpar o state da navegação para evitar aplicar novamente
      window.history.replaceState({}, document.title);
    } else {
      // Inicializar filtros vazios apenas se não há busca
      updateFilters({});
    }
  }, [location.state, searchParams]);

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

  const handleFiltersChange = (newFilters: IProjectFilters) => {
    updateFilters(newFilters);
  };

  const handleViewDetails = (projectId: number) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId.toString()));
  };

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

  const handleOpenReportModal = (projectId: number) => {
    setSelectedProjectId(projectId);
    setReportModalOpen(true);
    // Limpar erros anteriores quando abrir o modal
    dispatch(clearError());
  };

  const handleCloseReportModal = () => {
    setReportModalOpen(false);
    setSelectedProjectId(null);
    // Limpar erros quando fechar o modal
    dispatch(clearError());
  };

  const handleReportSubmit = async (reportData: any) => {
    console.log("Report submitted:", reportData);

    try {
      if (!selectedProjectId) {
        throw new Error("Nenhum projeto selecionado para denúncia");
      }

      // Mapear os dados do modal para o formato da API
      const complaintData = mapReportModalDataToComplaintData(reportData);

      console.log("Dados mapeados para API:", complaintData);

      await dispatch(
        createComplaint({
          jobPostId: selectedProjectId,
          complaintData,
        })
      ).unwrap();

      setReportModalOpen(false);
      setSelectedProjectId(null);
      dispatch(showToast({
        message: "Denúncia enviada com sucesso!",
        severity: ToastSeverity.Success,
      }));
    } catch (error: any) {
      console.error("Erro ao enviar denúncia:", error);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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
          {error instanceof Error ? error.message : "Erro ao carregar projetos. Tente novamente."}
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
            onReport={() => handleOpenReportModal(project.id)}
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

        {/* Banner de localização - mostrar apenas se o usuário não tem coordenadas */}
        {shouldShowLocationBanner && <LocationBanner />}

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
              //backgroundColor: "#004AAD",
              backgroundColor: "secondary.main",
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

        {/* Modal de Denúncia */}
        <ReportModal
          open={reportModalOpen}
          onClose={handleCloseReportModal}
          onSubmit={handleReportSubmit}
          isSubmitting={isSubmitting}
          error={complaintError}
        />
      </Box>
    </DashboardLayout>
  );
}
