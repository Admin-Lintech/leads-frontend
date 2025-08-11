import { Box, Typography, Stack, Button, Card, CardContent, Chip, IconButton, Select, MenuItem, FormControl } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LocationOn, Schedule, Edit, Delete, Visibility, ArrowBack, Warning } from "@mui/icons-material";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { PageTitle } from "@/components/projects/styles";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { useAppDispatch } from "@/stores";
import { setActiveTab, HEADER_TABS } from "@/stores/layout/header";

// Interface para projetos do usuário
interface MyProject {
  id: string;
  title: string;
  location: string;
  description: string;
  datePosted: string;
  status: "active" | "paused" | "completed" | "cancelled";
  tags: string[];
  connections: number;
  budget: string;
  deadline: string;
  views: number;
}

// Dados mockados para projetos do usuário
const mockMyProjects: MyProject[] = [
  // Agosto 2025
  {
    id: "1",
    title: "Desenvolvimento de aplicativo mobile",
    location: "Belém - Pará",
    description: "Preciso de um desenvolvedor para criar um aplicativo mobile nativo para iOS e Android. O app deve ter sistema de login, integração com APIs e interface moderna.",
    datePosted: "08/08/2025 às 14:30",
    status: "active",
    tags: ["Remoto", "Mobile", "React Native", "APIs"],
    connections: 15,
    budget: "R$ 4.500,00",
    deadline: "2 meses",
    views: 67,
  },
  {
    id: "2",
    title: "Consultoria em UX/UI Design",
    location: "São Paulo - SP",
    description: "Busco um especialista em UX/UI para redesenhar a interface do meu e-commerce. Preciso de wireframes, protótipos e design system completo.",
    datePosted: "05/08/2025 às 09:20",
    status: "active",
    tags: ["Remoto", "UX/UI", "E-commerce", "Figma"],
    connections: 22,
    budget: "R$ 3.200,00",
    deadline: "1 mês",
    views: 89,
  },
  // Julho 2025
  {
    id: "3",
    title: "Desenvolvimento de site institucional",
    location: "Rio de Janeiro - RJ",
    description: "Preciso de um desenvolvedor para criar um site institucional moderno e responsivo para minha empresa. O site deve ter cerca de 5 páginas principais, formulário de contato, galeria de imagens e integração com redes sociais.",
    datePosted: "25/07/2025 às 16:45",
    status: "active",
    tags: ["Remoto", "Tecnologia", "Sites", "WordPress"],
    connections: 18,
    budget: "R$ 2.500,00",
    deadline: "15 dias",
    views: 52,
  },
  {
    id: "4", 
    title: "Design de logotipo para cafeteria",
    location: "Belo Horizonte - MG",
    description: "Busco um designer criativo para desenvolver uma identidade visual completa para minha nova cafeteria. Preciso de logotipo, cartão de visita, cardápio e materiais de comunicação visual.",
    datePosted: "18/07/2025 às 11:15",
    status: "completed",
    tags: ["Design", "Logotipo", "Identidade Visual"],
    connections: 12,
    budget: "R$ 800,00",
    deadline: "Concluído",
    views: 38,
  },
  {
    id: "5",
    title: "Instalação elétrica residencial",
    location: "Salvador - BA", 
    description: "Necessito de um eletricista qualificado para fazer a instalação elétrica completa de uma casa de 120m². Inclui quadro de distribuição, tomadas, interruptores e iluminação.",
    datePosted: "12/07/2025 às 08:30",
    status: "completed",
    tags: ["Presencial", "Elétrica", "Residencial"],
    connections: 8,
    budget: "R$ 3.200,00",
    deadline: "Concluído",
    views: 31,
  },
  // Junho 2025
  {
    id: "6",
    title: "Consultoria em marketing digital",
    location: "Fortaleza - CE",
    description: "Procuro especialista em marketing digital para desenvolver estratégia de crescimento online para minha startup. Foco em redes sociais, SEO e campanhas pagas.",
    datePosted: "28/06/2025 às 13:20",
    status: "paused",
    tags: ["Remoto", "Marketing", "Consultoria", "SEO"],
    connections: 6,
    budget: "R$ 1.500,00",
    deadline: "Pausado",
    views: 24,
  },
  {
    id: "7",
    title: "Desenvolvimento de e-commerce",
    location: "Brasília - DF",
    description: "Preciso de um desenvolvedor para criar uma loja virtual completa com sistema de pagamento, gestão de estoque e painel administrativo.",
    datePosted: "15/06/2025 às 10:45",
    status: "completed",
    tags: ["Remoto", "E-commerce", "Laravel", "Vue.js"],
    connections: 25,
    budget: "R$ 6.800,00",
    deadline: "Concluído",
    views: 95,
  },
  // Maio 2025
  {
    id: "8",
    title: "Automação residencial",
    location: "Curitiba - PR",
    description: "Busco profissional para implementar sistema de automação residencial com controle de iluminação, climatização e segurança via aplicativo.",
    datePosted: "22/05/2025 às 15:10",
    status: "cancelled",
    tags: ["Presencial", "Automação", "IoT", "Smart Home"],
    connections: 4,
    budget: "R$ 5.500,00",
    deadline: "Cancelado",
    views: 19,
  },
];

export default function MyProjects() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [sortBy, setSortBy] = useState("recent");
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  // Definir aba ativa no header
  useEffect(() => {
    dispatch(setActiveTab(HEADER_TABS.PROJECTS));
  }, [dispatch]);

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
    // TODO: Implementar reporte de projeto
    console.log("Reportar projeto:", projectId);
  };

  const handleViewProject = (projectId: string) => {
    navigate(DashboardRoutes.PROJECT_DETAILS.replace(":id", projectId));
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "#4CAF50";
      case "paused":
        return "#FF9800";
      case "completed":
        return "#2196F3";
      case "cancelled":
        return "#F44336";
      default:
        return "#757575";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Ativo";
      case "paused":
        return "Pausado";
      case "completed":
        return "Concluído";
      case "cancelled":
        return "Cancelado";
      default:
        return "Desconhecido";
    }
  };

  // Função para agrupar projetos por mês
  const groupProjectsByMonth = (projects: MyProject[]) => {
    const grouped: { [key: string]: MyProject[] } = {};
    
    projects.forEach(project => {
      const date = new Date(project.datePosted.split(' ')[0].split('/').reverse().join('-'));
      const monthKey = date.toLocaleDateString('pt-BR', { 
        year: 'numeric', 
        month: 'long' 
      });
      
      if (!grouped[monthKey]) {
        grouped[monthKey] = [];
      }
      grouped[monthKey].push(project);
    });

    // Ordenar os meses (mais recente primeiro)
    const sortedKeys = Object.keys(grouped).sort((a, b) => {
      const dateA = new Date(grouped[a][0].datePosted.split(' ')[0].split('/').reverse().join('-'));
      const dateB = new Date(grouped[b][0].datePosted.split(' ')[0].split('/').reverse().join('-'));
      return dateB.getTime() - dateA.getTime();
    });

    const result: { [key: string]: MyProject[] } = {};
    sortedKeys.forEach(key => {
      result[key] = grouped[key].sort((a, b) => {
        const dateA = new Date(a.datePosted.split(' ')[0].split('/').reverse().join('-'));
        const dateB = new Date(b.datePosted.split(' ')[0].split('/').reverse().join('-'));
        return dateB.getTime() - dateA.getTime();
      });
    });

    return result;
  };

  const groupedProjects = groupProjectsByMonth(mockMyProjects);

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
                <MenuItem value="status">Por status</MenuItem>
                <MenuItem value="connections">Por conexões</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Stack>

        {/* Lista de projetos agrupados por mês */}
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
                                color: "#002 14E",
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
                              {project.location}
                            </Typography>
                          </Stack>
                        </Box>

                        {/* Ações */}
                        <Stack direction="row" spacing={1}>
                          <IconButton
                            size="small"
                            onClick={() => handleViewProject(project.id)}
                            sx={{ color: "#004AAD" }}
                            title="Visualizar"
                          >
                            <Visibility />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleReportProject(project.id)}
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
                        {expandedProjects[project.id]
                          ? project.description
                          : truncateText(project.description)}
                        {project.description.length > 150 && (
                          <Button
                            size="small"
                            onClick={() => toggleExpanded(project.id)}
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
                            {expandedProjects[project.id] ? "Recolher" : "Expandir"}
                          </Button>
                        )}
                      </Typography>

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
                          Postado em {project.datePosted}
                        </Typography>
                      </Stack>

                      {/* Tags */}
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                        {project.tags.map((tag, index) => (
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

        {/* Empty state quando não há projetos */}
        {mockMyProjects.length === 0 && (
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
      </Box>
    </DashboardLayout>
  );
}
