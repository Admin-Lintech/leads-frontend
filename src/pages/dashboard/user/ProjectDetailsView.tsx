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
import { createComplaint, mapReportModalDataToComplaintData } from "@/stores/complaint";
import { showToast, ToastSeverity } from "@/stores/toast";
import { openReportModal, closeReportModal, setReportModalSubmitting } from "@/stores/modal/reportModalSlice";

// Mapear valores para exibição
const deadlineMap = {
  asap: "O mais rápido possível",
  "15-days": "Nos próximos 15 dias",
  month: "No próximo mês",
  flexible: "Tenho flexibilidade",
  very_quick: "O mais rápido possível",
  next_fifteen_days: "Nos próximos 15 dias",
  until_next_month: "No próximo mês",
  have_flexibility: "Tenho flexibilidade",
};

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
  const { isSubmitting, error: complaintError } = useAppSelector((state) => state.complaint);
  const { isOpen: reportModalOpen } = useAppSelector((state) => state.reportModal);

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

  const handleCloseReportModal = () => {
    dispatch(closeReportModal());
  };

  const handleReportSubmit = async (reportData: any) => {
    console.log("Report submitted:", reportData);

    try {
      if (!job || !job.id) {
        throw new Error("Nenhum projeto selecionado para denúncia");
      }

      dispatch(setReportModalSubmitting(true));

      // Mapear os dados do modal para o formato da API
      const complaintData = mapReportModalDataToComplaintData(reportData);

      console.log("Dados mapeados para API:", complaintData);

      await dispatch(
        createComplaint({
          jobPostId: job.id,
          complaintData,
        })
      ).unwrap();

      dispatch(closeReportModal());
      dispatch(showToast({
        message: "Denúncia enviada com sucesso!",
        severity: ToastSeverity.Success,
      }));
    } catch (error: any) {
      console.error("Erro ao enviar denúncia:", error);
    } finally {
      dispatch(setReportModalSubmitting(false));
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
        <MiddleSection>
          {/* Description */}
          <DescriptionSection>
            <SectionLabel>Descrição do projeto:</SectionLabel>
            <SectionContent style={{ whiteSpace: "pre-line" }}>{job.description}</SectionContent>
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
          <InfoSidebar>
            <Box>
              <InfoTitle style={{ textAlign: "center"}}>Informações extras</InfoTitle>
              <Stack spacing={3}>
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
                    {experienceMap[job.experiencie as keyof typeof experienceMap] || "Não informado"}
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
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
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
                <InfoRow>
                  <InfoLabel>
                    <span
                      style={{
                        color: "#004AAD",
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                    >
                      Ver anexos do projeto:
                    </span>
                  </InfoLabel>
                </InfoRow>
              </Stack>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px", // Reduzido de 24px
                width: "100%",
              }}
            >
              {!isOwner && (
                <ConnectButton 
                  fullWidth 
                  startIcon={connecting ? <CircularProgress size={20} color="inherit" /> : <Group />}
                  onClick={handleConnectToJob}
                  disabled={connecting || hasConnected || hasReachedLimit}
                >
                  {connecting ? "Negociando..." : hasConnected ? "Já Negociado" : hasReachedLimit ? "Limite Atingido" : "Negociar"}
                </ConnectButton>
              )}
              <Divider sx={{ width: "100%", borderColor: "#B0C7E6" }} />
              {!isOwner && (
                <IconButton
                  size="small"
                  onClick={handleOpenReportModal}
                  title="Denunciar projeto"
                  sx={{
                    color: "#B3261E",
                    "&:hover": {
                      backgroundColor: "rgba(179, 38, 30, 0.1)",
                    },
                  }}
                >
                  <ReportProblem fontSize="small" /> Denunciar
                </IconButton>
              )}
            </Box>
          </InfoSidebar>
        </MiddleSection>

        {/* Bottom Section */}
        <BottomSection>
          <SectionLabel>Habilidades desejadas</SectionLabel>
          <Stack direction="row" sx={{ mt: 1.5, flexWrap: "wrap", gap: 1 }}>
            {" "}
            {/* Reduzido mt de 2 para 1.5 */}
            {job.selected_skills.map((skill: any) => (
              <DetailsSkillChip key={skill.id} label={skill.name} />
            ))}
          </Stack>
        </BottomSection>
      </ProjectContainerWithoutBox>
    );
  };

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: "1200px", margin: "0 auto", padding: "0 16px" }}>
        {" "}
        {/* Reduzido de padding: "0 24px" */}
        {/* Botão de voltar */}
        <Box sx={{ mb: 2 }}>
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
