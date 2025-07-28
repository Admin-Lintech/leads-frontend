import { useEffect } from "react";
import {
  Box,
  Typography,
  Stack,
  CircularProgress,
  Alert,
  Pagination,
  Divider,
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
import type { Job } from "@/api/jobsApi";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import ProjectCard from "@/components/projects/ProjectCard";
import SortDropdown from "@/components/projects/SortDropdown";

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

  // Carregar projetos na inicialização e quando parâmetros mudarem
  useEffect(() => {
    dispatch(fetchPublishedProjects({
      page: currentPage,
      per_page: perPage,
      sort_by: sortBy,
      order_by: orderBy,
    }));
  }, [dispatch, currentPage, sortBy, orderBy, perPage]);

  // Função para alterar ordenação
  const handleSortChange = (newSortBy: "created_at" | "title" | "budget", newOrderBy: "asc" | "desc") => {
    dispatch(setSorting({ sortBy: newSortBy, orderBy: newOrderBy }));
  };

  // Função para alterar página
  const handlePageChange = (_: React.ChangeEvent<unknown>, page: number) => {
    dispatch(setCurrentPage(page));
    // Scroll suave para o topo
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Função para navegar para detalhes do projeto
  const handleViewDetails = (projectId: number) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId.toString()));
  };

  // Função para agrupar projetos por mês/ano
  const groupProjectsByMonth = (projects: Job[]) => {
    const groups: { [key: string]: Job[] } = {};
    
    projects.forEach((project) => {
      const date = new Date(project.created_at);
      const monthYear = date.toLocaleDateString("pt-BR", { 
        month: "long", 
        year: "numeric" 
      });
      const capitalizedMonth = monthYear.charAt(0).toUpperCase() + monthYear.slice(1);
      
      if (!groups[capitalizedMonth]) {
        groups[capitalizedMonth] = [];
      }
      groups[capitalizedMonth].push(project);
    });
    
    return groups;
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

    // Agrupar projetos por mês
    const groupedProjects = groupProjectsByMonth(projects);

    return (
      <Box>
        {Object.entries(groupedProjects).map(([monthYear, monthProjects], groupIndex) => (
          <Box key={monthYear} sx={{ mb: 4 }}>
            {/* Título do mês */}
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                fontSize: "24px",
                color: "#001A3D",
                mb: 3,
                lineHeight: "1.171875em",
                letterSpacing: "-2%",
              }}
            >
              {monthYear}
            </Typography>

            {/* Cards dos projetos */}
            <Stack spacing={3}>
              {monthProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onViewDetails={() => handleViewDetails(project.id)}
                />
              ))}
            </Stack>

            {/* Linha divisória entre meses (exceto no último grupo) */}
            {groupIndex < Object.entries(groupedProjects).length - 1 && (
              <Divider 
                sx={{ 
                  mt: 4, 
                  borderColor: "#B0C7E6",
                  borderWidth: "1px" 
                }} 
              />
            )}
          </Box>
        ))}
      </Box>
    );
  };

  return (
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1136px",
          margin: "0 auto",
          padding: "40px 16px",
        }}
      >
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
            Acompanhe o status dos projetos que você publicou.
          </Typography>
        </Box>

        {/* Header com filtros */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 4 }}
        >
          <Box />
          <SortDropdown
            sortBy={sortBy}
            orderBy={orderBy}
            onSortChange={handleSortChange}
          />
        </Stack>

        {/* Conteúdo principal */}
        {renderContent()}

        {/* Paginação */}
        {totalPages > 1 && !loading && !error && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              size="large"
              sx={{
                "& .MuiPaginationItem-root": {
                  backgroundColor: "#FCFDFF",
                  border: "1px solid #B0C7E6",
                  color: "#567BAD",
                  fontWeight: 400,
                  fontSize: "16px",
                  "&.Mui-selected": {
                    backgroundColor: "#E6EDF7",
                    color: "#004AAD",
                    fontWeight: 700,
                  },
                  "&:hover": {
                    backgroundColor: "#E6EDF7",
                  },
                },
              }}
            />
          </Box>
        )}

        {/* Informações da paginação */}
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
    </DashboardLayout>
  );
}
