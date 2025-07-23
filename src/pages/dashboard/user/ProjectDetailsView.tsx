import {
  Box,
  Typography,
  Divider,
  Stack,
  Chip,
  Paper,
  styled,
  Button,
  CircularProgress,
} from "@mui/material";
import { Group } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { getFreelancerTypes, getJobById, type FreelancerType, type Job } from "@/api/jobsApi";

// Styled Components
const PageTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 900,
  fontSize: "42px",
  color: theme.palette.primary.main,
  textAlign: "left",
  marginBottom: "8px",
}));

const SectionDescription = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "24px",
  color: "#001A3D",
  marginBottom: "40px",
}));

const ProjectContainer = styled(Paper)(() => ({
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  padding: "48px",
  marginBottom: "40px",
  maxWidth: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "40px",
}));

// Componente estilizado para a seção superior
const TopSection = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
}));

const MiddleSection = styled(Box)(() => ({
  display: "flex",
  gap: "40px",
  alignItems: "flex-start",
  margin: "24px 0",
}));

const DescriptionSection = styled(Box)(() => ({
  flex: 1,
  maxWidth: "calc(100% - 420px)",
}));

const BottomSection = styled(Box)(() => ({
  width: "100%",
  marginTop: "24px",
}));

const ProjectTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "36px",
  color: theme.palette.primary.main,
  marginBottom: "8px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

const ProjectDate = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#00214E",
  marginBottom: "32px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

const SectionLabel = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "24px",
  color: "#001A3D",
  marginBottom: "8px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

const SectionContent = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#00214E",
  marginBottom: "32px",
  lineHeight: "1.5",
  letterSpacing: "-2%",
}));

const SkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: "#FCFDFF",
  borderRadius: "8px",
  fontSize: "20px",
  fontWeight: 400,
  padding: "12px 24px",
  height: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "& .MuiChip-label": {
    padding: "0",
  },
}));

const InfoSidebar = styled(Box)(() => ({
  width: "380px",
  padding: "24px",
  backgroundColor: "#E6EDF7",
  border: "1px solid #B0C7E6",
  borderRadius: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "40px",
  height: "fit-content",
  flexShrink: 0,
  flexGrow: 0,
}));

const InfoTitle = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 700,
  fontSize: "18px",
  lineHeight: "21px",
  letterSpacing: "-0.02em",
  color: "#001E47",
  marginBottom: "16px",
}));

const InfoRow = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  marginBottom: "12px",
}));

const InfoLabel = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "16px",
  color: "#5A6C84",
  marginRight: "8px",
}));

const InfoValue = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 500,
  fontSize: "14px",
  lineHeight: "16px",
  textAlign: "right",
  color: "#001E47",
}));

const ConnectButton = styled(Button)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  padding: "12px 20px",
  gap: "8px",
  width: "100%",
  height: "48px",
  background: "linear-gradient(90deg, #004AAD 0%, #001E47 100%)",
  borderRadius: "8px",
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 700,
  fontSize: "15px",
  lineHeight: "18px",
  textAlign: "center",
  color: "#FCFDFF",
  textTransform: "none",
  "&:hover": {
    background: "linear-gradient(90deg, #003D8F 0%, #001733 100%)",
  },
}));

const QuestionText = styled(Typography)({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "13px",
  lineHeight: "15px",
  textAlign: "center",
  color: "#5A6C84",
  cursor: "pointer",
  "&:hover": {
    textDecoration: "underline",
  },
});

// Componente de link para anexos (mantido para referência futura)
// const AttachmentsLink = styled(Typography)(({ theme }) => ({
//   color: theme.palette.primary.main,
//   textDecoration: "underline",
//   cursor: "pointer",
//   fontSize: "16px",
//   fontWeight: 400,
//   textAlign: "center",
//   marginTop: "16px",
//   display: "inline-block",
//   "&:hover": {
//     color: theme.palette.primary.dark,
//   },
// }));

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

export default function ProjectDetailsView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [freelancerTypes, setFreelancerTypes] = useState<FreelancerType[]>([]);
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

        // Carregar tipos de freelancer e dados do job em paralelo
        const [types, jobData] = await Promise.all([getFreelancerTypes(), getJobById(id)]);

        setFreelancerTypes(types);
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

  // Função para formatar a data
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");

    return `Postado em ${day}/${month}/${year} às ${hours}:${minutes}`;
  };

  // Função para formatar o orçamento
  const formatBudget = (budget: string | number) => {
    const numericBudget = typeof budget === "string" ? parseFloat(budget) : budget;
    return numericBudget.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  // Função para obter o nome do tipo de freelancer
  const getFreelancerTypeName = (typeId: number) => {
    const type = freelancerTypes.find((t) => t.id === typeId);
    return type?.name || "Tipo não encontrado";
  };

  // Renderização condicional baseada no estado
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
      <ProjectContainer elevation={0}>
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
            <Box mt={4}>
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
              <InfoTitle>Informações extras</InfoTitle>
              <Stack spacing={2}>
                <InfoRow>
                  <InfoLabel>Categoria:</InfoLabel>
                  <InfoValue>{getFreelancerTypeName(job.freelancer_type_id)}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Orçamento:</InfoLabel>
                  <InfoValue>{formatBudget(job.budget)}</InfoValue>
                </InfoRow>
                <InfoRow>
                  <InfoLabel>Prazo:</InfoLabel>
                  <InfoValue>
                    {deadlineMap[job.deadline as keyof typeof deadlineMap] || "A combinar"}
                  </InfoValue>
                </InfoRow>
              </Stack>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "24px",
                width: "100%",
              }}
            >
              <ConnectButton fullWidth startIcon={<Group />}>
                Conectar Lead
              </ConnectButton>
              <Divider sx={{ width: "100%", borderColor: "#B0C7E6" }} />
              <QuestionText>Dúvidas? Faça uma pergunta</QuestionText>
            </Box>
          </InfoSidebar>
        </MiddleSection>

        {/* Bottom Section */}
        <BottomSection>
          <SectionLabel>Habilidades desejadas</SectionLabel>
          <Stack direction="row" sx={{ mt: 2, flexWrap: "wrap", gap: 1 }}>
            {job.selected_skills.map((skill: any) => (
              <SkillChip key={skill.id} label={skill.name} />
            ))}
          </Stack>
        </BottomSection>
      </ProjectContainer>
    );
  };

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <PageTitle>Detalhes do Projeto</PageTitle>
        <SectionDescription>Visualize os detalhes do projeto</SectionDescription>
        {renderContent()}
      </Box>
    </DashboardLayout>
  );
}
