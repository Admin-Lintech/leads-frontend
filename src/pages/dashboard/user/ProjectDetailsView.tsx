import {
  Box,
  Typography,
  Divider,
  Stack,
  Button,
  CircularProgress,
  IconButton,
} from "@mui/material";
import { Group, ArrowBack, ReportProblem } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { formatDate } from "@/utils/dateFormat";
import type { Job } from "@/models/job";
import type { FreelancerType } from "@/models/freelancerType";
import {
  BottomSection,
  DetailsSkillChip,
  SectionLabel,
  SectionContent,
  ProjectTitle,
  ProjectDate,
  InfoLabel,
  InfoValue,
  InfoRow,
  InfoSidebar,
  InfoTitle,
  TopSection,
  MiddleSection,
  DescriptionSection,
  ConnectButton,
  ProjectContainerWithoutBox,
} from "@/components/projects/styles";
import { getJobById, connectToJob } from "@/stores/project/projectAction";
import { useAppDispatch, useAppSelector } from "@/stores";
import { formatBudget } from "@/utils/budget";
import ReportModal from "@/components/common/ReportModal";
import { openReportModal } from "@/stores/modal/reportModalSlice";

// Mapear valores para exibição
const experienceMap = {
  assistant: "Assistente",
  junior: "Júnior",
  mid: "Pleno",
  senior: "Sênior",
  all: "Todos",
};

export default function ProjectDetailsView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const freelancerType = useAppSelector((state) => state.project.freelancerTypes);
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.auth.user);

  // Carregar dados do projeto
  useEffect(() => {
    const loadData = async () => {
      if (!id) {
        setError("ID do projeto não fornecido.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const jobData = await dispatch(getJobById(id)).unwrap();

        setJob(jobData);
      } catch (err: any) {
        console.error("Erro ao carregar dados:", err);
        setError(
          err.message || "Erro ao carregar os dados do projeto. Tente novamente mais tarde."
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const isOwner = Boolean(currentUser && job && (job as any).user?.id === currentUser.id);

  const hasConnected = Boolean(job && (job as Job).has_connected);
  const hasReported = Boolean(job && (job as Job).has_reported);

  const maxConnections = 3; // Pode vir do backend futuramente
  const currentConnections = job?.connections_count || 0;
  const hasReachedLimit = currentConnections >= maxConnections;

  const getTypeName = (typeId: number) => {
    const type = freelancerType.find((t: FreelancerType) => t.id === typeId);
    return type ? type.name : "Categoria não encontrada";
  };

  // Função para conectar ao projeto
  const handleConnectToJob = async () => {
    if (!job || !job.id) return;

    try {
      setConnecting(true);
      await dispatch(connectToJob(job.id)).unwrap();
      // Após conectar com sucesso, podemos redirecionar ou atualizar o estado
      // Por exemplo, voltar para a lista de projetos
      navigate(-1);
    } catch (error) {
      // O erro já é tratado pela action com toast
      console.error("Erro ao conectar ao projeto:", error);
    } finally {
      setConnecting(false);
    }
  };

  const handleOpenReportModal = () => {
    if (job?.id) {
      dispatch(openReportModal({ jobId: job.id }));
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <Box display="flex" justifyContent="center" my={4}>
          <CircularProgress />
        </Box>
      );
    }

    if (error) {
      return (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography color="error">{error}</Typography>
          <Button variant="contained" onClick={() => window.location.reload()} sx={{ mt: 2 }}>
            Tentar novamente
          </Button>
        </Box>
      );
    }

    if (!job) {
      return (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography>Projeto não encontrado.</Typography>
          <Button variant="contained" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
            Voltar
          </Button>
        </Box>
      );
    }

    return (
      <ProjectContainerWithoutBox elevation={0}>
        {/* Top Section */}
        <TopSection>
          <ProjectTitle>{job.title}</ProjectTitle>
          <ProjectDate>{formatDate(job.created_at)}</ProjectDate>
        </TopSection>

        {/* Middle Section */}
        <MiddleSection
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            gap: { xs: 2, lg: 3 },
            alignItems: "flex-start",
          }}
        >
          {/* Description */}
          <DescriptionSection sx={{ flex: 1, minWidth: 0, order: { xs: 1, lg: 1 } }}>
            <SectionLabel>Descrição do projeto:</SectionLabel>
            <SectionContent>{job.description}</SectionContent>
            <SectionLabel>Localização:</SectionLabel>
            <SectionContent>
              {(job as any).user?.state} - {(job as any).user?.city}
              {(job as any).user?.district && ` - ${(job as any).user?.district}`}
            </SectionContent>
            <Box mt={3}>
              {" "}
              {/* Reduzido de mt={4} */}
              <SectionLabel>Informações para contato:</SectionLabel>
              <SectionContent>
                <strong>Nome do solicitante</strong>: {job.contact_name}
                <br />
                <strong>Telefone para contato</strong>: +55 {job.contact_phone}
                <br />
                <strong>E-mail</strong>: {job.contact_email}
              </SectionContent>
            </Box>
          </DescriptionSection>

          {/* Info Sidebar */}
          <InfoSidebar
            sx={{
              order: { xs: 2, lg: 2 },
              mt: { xs: 2, lg: 0 },
            }}
          >
            <Box>
              <InfoTitle style={{ textAlign: "center" }}>Informações extras</InfoTitle>
              <Stack spacing={{ xs: 2, sm: 3 }}>
                <InfoRow>
                  <InfoLabel
                    style={{
                      color: "#000",
                    }}
                  >
                    Categoria:
                  </InfoLabel>
                  <InfoValue>{getTypeName(job.freelancer_type_id)}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel
                    style={{
                      color: "#000",
                    }}
                  >
                    Orçamento:
                  </InfoLabel>
                  <InfoValue>{formatBudget(job.budget)}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel
                    style={{
                      color: "#000",
                    }}
                  >
                    Nível de experiência:
                  </InfoLabel>
                  <InfoValue>
                    {experienceMap[job.experiencie as keyof typeof experienceMap] ||
                      "Não informado"}
                  </InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel
                    style={{
                      color: "#000",
                    }}
                  >
                    Tipo de serviço:
                  </InfoLabel>
                  <InfoValue>{job.is_digital ? "Digital" : "Físico"}</InfoValue>
                </InfoRow>

                <InfoRow>
                  <InfoLabel
                    style={{
                      color: "#000",
                    }}
                  >
                    Conexões:
                  </InfoLabel>
                  <InfoValue>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography variant="body2">
                        {job.connections_count || 0} de {maxConnections} vagas preenchidas
                      </Typography>
                      {hasReachedLimit && (
                        <Typography variant="caption" color="error">
                          (Limite atingido)
                        </Typography>
                      )}
                    </Box>
                  </InfoValue>
                </InfoRow>
                {job.files && job.files.length > 0 && (
                  <InfoRow>
                    <InfoLabel>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: "#000", mb: 1 }}>
                        Anexos do projeto ({job.files.length}):
                      </Typography>
                      <Stack spacing={1}>
                        {job.files.map((file) => (
                          <Box
                            key={file.id}
                            component="a"
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              color: "#004AAD",
                              textDecoration: "none",
                              "&:hover": {
                                textDecoration: "underline",
                              },
                            }}
                          >
                            <Typography variant="body2">📎 {file.original_name}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              ({(file.size / 1024).toFixed(2)} KB)
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </InfoLabel>
                  </InfoRow>
                )}
              </Stack>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: { xs: 2, sm: 3 },
                width: "100%",
                mt: { xs: 2, sm: 3 },
              }}
            >
              {!isOwner && (
                <ConnectButton
                  fullWidth
                  startIcon={
                    connecting ? <CircularProgress size={20} color="inherit" /> : <Group />
                  }
                  onClick={handleConnectToJob}
                  disabled={connecting || hasConnected || hasReachedLimit}
                  sx={{
                    color: "#fff",
                    backgroundColor: hasConnected || hasReachedLimit ? "#9E9E9E" : "#004AAD",
                    "&:hover": {
                      backgroundColor: hasConnected || hasReachedLimit ? "#9E9E9E" : "#003580",
                    },
                    cursor:
                      connecting || hasConnected || hasReachedLimit ? "not-allowed" : "pointer",
                    "&.Mui-disabled": {
                      color: "#ffffffb2",
                    },
                  }}
                >
                  {connecting
                    ? "Negociando..."
                    : hasConnected
                    ? "Já Negociado"
                    : hasReachedLimit
                    ? "Limite Atingido"
                    : "Negociar"}
                </ConnectButton>
              )}
              <Divider sx={{ width: "100%", borderColor: "#B0C7E6" }} />
              {!isOwner && (
                <IconButton
                  size="small"
                  onClick={handleOpenReportModal}
                  title={hasReported ? "Você já denunciou este projeto" : "Denunciar projeto"}
                  disabled={hasReported}
                  sx={{
                    color: hasReported ? "#9E9E9E" : "#B3261E",
                    "&:hover": {
                      backgroundColor: hasReported ? "transparent" : "rgba(179, 38, 30, 0.1)",
                    },
                    cursor: hasReported ? "not-allowed" : "pointer",
                  }}
                >
                  <ReportProblem fontSize="small" /> {hasReported ? "Já Denunciado" : "Denunciar"}
                </IconButton>
              )}
            </Box>
          </InfoSidebar>
        </MiddleSection>

        {/* Bottom Section */}
        <BottomSection sx={{ mt: { xs: 3, sm: 4 } }}>
          <SectionLabel>Habilidades desejadas</SectionLabel>
          <Stack
            direction="row"
            sx={{
              mt: { xs: 1, sm: 1.5 },
              flexWrap: "wrap",
              gap: { xs: 0.75, sm: 1 },
            }}
          >
            {job.selected_skills.map((skill: any) => (
              <DetailsSkillChip
                key={skill.id}
                label={skill.name}
                sx={{
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  height: { xs: 28, sm: 32 },
                }}
              />
            ))}
          </Stack>
        </BottomSection>
      </ProjectContainerWithoutBox>
    );
  };

  return (
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: { xs: "0 8px", sm: "0 16px" },
          width: "100%",
        }}
      >
        {/* Botão de voltar */}
        <Box sx={{ mb: { xs: 1, sm: 2 } }}>
          {" "}
          {/* Reduzido de mb: 3 */}
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
            sx={{
              color: "#004AAD",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 500,
              padding: "8px 16px",
              "&:hover": {
                backgroundColor: "#E6EDF7",
              },
            }}
          >
            Voltar
          </Button>
        </Box>
        {renderContent()}
      </Box>

      {/* Modal de Denúncia */}
      <ReportModal />
    </DashboardLayout>
  );
}
