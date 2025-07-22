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
import { getFreelancerTypes, type FreelancerType } from "@/api/jobsApi";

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
  display: "block",
  maxWidth: "100%",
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
  '&:hover': {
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
  '&:hover': {
    textDecoration: "underline"
  }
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

// Mapeamento de prazos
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

// Interface para os dados do job
interface JobData {
  id: number;
  title: string;
  description: string;
  deadline: keyof typeof deadlineMap;
  is_digital: boolean;
  contact_email: string;
  contact_phone: string;
  contact_name: string;
  freelancer_type_id: number;
  budget: number;
  skills: Array<{ id: number; name: string }>;
  created_at: string;
  updated_at: string;
}

export default function ProjectDetailsView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [freelancerTypes, setFreelancerTypes] = useState<FreelancerType[]>([]);
  const [job, setJob] = useState<JobData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carregar tipos de freelancer
  useEffect(() => {
    const loadData = async () => {
      try {
        // Carregar tipos de freelancer
        const types = await getFreelancerTypes();
        setFreelancerTypes(types);

        // TODO: Adicionar chamada para buscar o job pelo ID
        // Exemplo de como seria a chamada:
        // const jobData = await getJobById(id);
        // setJob(jobData);

        // Simulando dados de um job para fins de desenvolvimento
        setJob({
          id: parseInt(id || '1'),
          title: "Desenvolvimento de Site Institucional",
          description: "Preciso de um site institucional para minha empresa com as seguintes características:\n\n- Página inicial com banner principal\n- Sobre a empresa\n- Serviços\n- Portfólio\n- Blog\n- Formulário de contato\n\nO design deve ser moderno e responsivo, seguindo as cores da nossa marca.",
          deadline: "next_fifteen_days",
          is_digital: true,
          contact_email: "empresa@exemplo.com",
          contact_phone: "91999999999",
          contact_name: "João Silva",
          freelancer_type_id: 1,
          budget: 5000,
          skills: [
            { id: 1, name: "Web Design" },
            { id: 2, name: "Frontend Development" },
            { id: 3, name: "UI/UX Design" },
          ],
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

        setLoading(false);
      } catch (err) {
        console.error("Erro ao carregar dados:", err);
        setError("Erro ao carregar os dados do projeto. Tente novamente mais tarde.");
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  // Função para formatar a data
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');

    return `Postado em ${day}/${month}/${year} às ${hours}:${minutes}`;
  };

  // Função para formatar o orçamento
  const formatBudget = (budget: number) => {
    return budget.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  // Função para obter o nome do tipo de freelancer
  const getFreelancerTypeName = (typeId: number) => {
    const type = freelancerTypes.find(t => t.id === typeId);
    return type ? type.name : "Desenvolvimento";
  };

  if (loading) {
    return (
      <DashboardLayout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <CircularProgress />
        </Box>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography color="error">{error}</Typography>
          <Button variant="contained" onClick={() => window.location.reload()} sx={{ mt: 2 }}>
            Tentar novamente
          </Button>
        </Box>
      </DashboardLayout>
    );
  }

  if (!job) {
    return (
      <DashboardLayout>
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography>Projeto não encontrado.</Typography>
          <Button variant="contained" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
            Voltar
          </Button>
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1136px",
          margin: "0 auto",
          padding: "40px 16px",
        }}
      >
        {/* Header */}
        <Box sx={{ mb: 5 }}>
          <PageTitle>Detalhes do projeto</PageTitle>
          <SectionDescription>
            Visualize os detalhes e especificações deste projeto.
          </SectionDescription>
        </Box>

        <Divider sx={{ mb: 5, borderColor: "#B0C7E6" }} />

        {/* Project Details */}
        <ProjectContainer elevation={0}>
          <Box sx={{ display: "flex", gap: "64px" }}>
            {/* Main Content */}
            <Box sx={{ flex: 1 }}>
              {/* Project Header */}
              <Box sx={{ mb: 4 }}>
                <ProjectTitle>{job.title}</ProjectTitle>
                <ProjectDate>{formatDate(job.created_at)}</ProjectDate>
              </Box>

              {/* Project Details */}
              <Stack spacing={4}>
                {/* Description */}
                <Box>
                  <SectionLabel>Descrição de projeto:</SectionLabel>
                  <SectionContent style={{ whiteSpace: 'pre-line' }}>
                    {job.description}
                  </SectionContent>
                </Box>

                {/* Location */}
                <Box>
                  <SectionLabel>Localização:</SectionLabel>
                  <SectionContent>
                    {job.is_digital ? "Remoto" : "Presencial"}
                  </SectionContent>
                </Box>

                {/* Contact Information */}
                <Box>
                  <SectionLabel>Informações para contato:</SectionLabel>
                  <SectionContent>
                    <strong>Nome do solicitante</strong>: {job.contact_name}
                    <br />
                    <strong>Telefone para contato</strong>: +55 {job.contact_phone}
                    <br />
                    <strong>E-mail</strong>: {job.contact_email}
                  </SectionContent>
                </Box>
              </Stack>

              <Divider sx={{ my: 4, borderColor: "#B0C7E6" }} />

              {/* Skills */}
              <Box>
                <SectionLabel>Habilidades desejadas</SectionLabel>
                <Stack direction="row" spacing={2} sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
                  {job.skills.map((skill) => (
                    <SkillChip key={skill.id} label={skill.name} />
                  ))}
                </Stack>
              </Box>
            </Box>

            {/* Info Sidebar */}
            <InfoSidebar>
              <Box>
                <InfoTitle>Informações extras</InfoTitle>

                <Stack spacing={2}>
                  <InfoRow>
                    <InfoLabel>Categoria:</InfoLabel>
                    <InfoValue>
                      {getFreelancerTypeName(job.freelancer_type_id)}
                    </InfoValue>
                  </InfoRow>

                  <InfoRow>
                    <InfoLabel>Orçamento:</InfoLabel>
                    <InfoValue>{formatBudget(job.budget)}</InfoValue>
                  </InfoRow>

                  <InfoRow>
                    <InfoLabel>Prazo:</InfoLabel>
                    <InfoValue>
                      {deadlineMap[job.deadline] || "A combinar"}
                    </InfoValue>
                  </InfoRow>
                </Stack>
              </Box>

              <Box sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "0px",
                gap: "24px",
                width: "324px",
                height: "127px",
              }}>
                <ConnectButton startIcon={<Group />}>
                  Conectar Lead
                </ConnectButton>

                <Divider sx={{
                  border: "1px solid #B0C7E6",
                  my: 0,
                }} />

                <QuestionText>Dúvidas? Faça uma pergunta</QuestionText>
              </Box>
            </InfoSidebar>
          </Box>
        </ProjectContainer>
      </Box>
    </DashboardLayout>
  );
}
