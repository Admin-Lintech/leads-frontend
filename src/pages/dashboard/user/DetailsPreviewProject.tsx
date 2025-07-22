import {
  Box,
  Typography,
  Button,
  Divider,
  Stack,
  Chip,
  Paper,
  styled,
  alpha,
} from "@mui/material";
import {
  Group,
  Login,
  Delete,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { useAppSelector, useAppDispatch } from "@/stores";
import { resetForm, setSubmitting } from "@/stores/project/projectSlice";
import { createJob, mapFormDataToJobData, getFreelancerTypes, type FreelancerType } from "@/api/jobsApi";
import { showToast } from "@/stores/toast";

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
  backgroundColor: "#E6EDF7",
  border: "2px solid #B0C7E6",
  borderRadius: "12px",
  padding: "64px 48px",
  width: "420px",
  height: "631px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "64px",
}));

const InfoTitle = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "24px",
  color: "#001A3D",
  textAlign: "center",
  marginBottom: "32px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

const InfoRow = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "8px",
  alignSelf: "stretch",
}));

const InfoLabel = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#001A3D",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
}));

const InfoValue = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#001A3D",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
}));

const AttachmentsLink = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "20px",
  color: theme.palette.primary.main,
  textAlign: "center",
  cursor: "pointer",
  textDecoration: "underline",
  "&:hover": {
    textDecoration: "none",
  },
}));

const ConnectButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #001E47 100%)`,
  color: "#FCFDFF",
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "20px",
  fontWeight: 400,
  padding: "16px 24px",
  border: "1px solid #E6EDF7",
  width: "100%",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, #001E47 100%)`,
  },
}));

const QuestionText = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#001A3D",
  textAlign: "center",
}));

const BottomDescription = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#002C68",
  textAlign: "center",
  marginBottom: "40px",
}));

const ActionButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'buttonVariant',
})<{ buttonVariant: "primary" | "secondary" }>(
  ({ theme, buttonVariant }) => ({
    borderRadius: "12px",
    textTransform: "none",
    fontSize: "20px",
    fontWeight: 400,
    padding: "16px 32px",
    height: "56px",
    ...(buttonVariant === "primary"
      ? {
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #001E47 100%)`,
          color: "#FCFDFF",
          border: "1px solid #E6EDF7",
          "&:hover": {
            background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, #001E47 100%)`,
          },
        }
      : {
          backgroundColor: "transparent",
          color: theme.palette.primary.main,
          border: `1px solid ${theme.palette.primary.main}`,
          "&:hover": {
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
          },
        }),
  })
);

// Mapear valores para exibição
const deadlineMap = {
  asap: "O mais rápido possível",
  "15-days": "Nos próximos 15 dias",
  month: "No próximo mês",
  flexible: "Tenho flexibilidade",
};

export default function DetailsPreviewProject() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { formData, isSubmitting } = useAppSelector((state) => state.project);
  
  const [freelancerTypes, setFreelancerTypes] = useState<FreelancerType[]>([]);

  // Carregar tipos de freelancer para exibir o nome da categoria
  useEffect(() => {
    const loadFreelancerTypes = async () => {
      try {
        const types = await getFreelancerTypes();
        setFreelancerTypes(types);
      } catch (error) {
        console.error("Erro ao carregar tipos de freelancer:", error);
      }
    };

    loadFreelancerTypes();
  }, []);

  // Função para formatar a data atual
  const getCurrentDate = () => {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, "0");
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const year = now.getFullYear();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    
    return `Postado em ${day}/${month}/${year} às ${hours}:${minutes}`;
  };

  // Função para obter nomes das skills
  const getSkillNames = () => {
    const freelancerType = freelancerTypes.find(type => type.id === formData.freelancerTypeId);
    if (!freelancerType) return ["Tecnologia", "Sites", "Programação"];
    
    return formData.skills
      .map(skillId => freelancerType.skills.find(skill => skill.id === skillId)?.name)
      .filter(Boolean) as string[];
  };

  // Função para formatar o orçamento
  const formatBudget = () => {
    if (!formData.budget) return "A combinar";
    return formData.budget.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const handlePublishProject = async () => {
    try {
      dispatch(setSubmitting(true));
      
      // Mapear dados do formulário para o formato esperado pelo backend
      const jobData = mapFormDataToJobData(formData);
      
      console.log("Enviando dados para o backend:", jobData);
      
      // Fazer chamada para o backend
      const createdJob = await createJob(jobData);
      
      console.log("Projeto criado com sucesso:", createdJob);
      
      // Mostrar mensagem de sucesso
      dispatch(showToast({
        message: "Projeto publicado com sucesso!",
        severity: "success",
      }));
      
      // Limpar formulário após sucesso
      dispatch(resetForm());
      
      // Navegar para página de projetos ou dashboard
      navigate("/dashboard/home");
    } catch (error: any) {
      console.error("Erro ao publicar projeto:", error);
      
      // Mostrar mensagem de erro
      dispatch(showToast({
        message: error.message || "Erro ao publicar projeto. Tente novamente.",
        severity: "error",
      }));
    } finally {
      dispatch(setSubmitting(false));
    }
  };

  const handleDiscardProject = () => {
    dispatch(resetForm());
    navigate("/dashboard/home");
  };

  const handleViewAttachments = () => {
    // Implementar visualização de anexos
    console.log("Visualizar anexos:", formData.files);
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
        {/* Header */}
        <Box sx={{ mb: 5 }}>
          <PageTitle>Detalhes do projeto</PageTitle>
          <SectionDescription>
            Os detalhes e especificações do seu projeto serão vistos desta forma
            após a conexão do profissional.
          </SectionDescription>
        </Box>

        <Divider sx={{ mb: 5, borderColor: "#B0C7E6" }} />

        {/* Project Preview - Single Card with Sidebar */}
        <ProjectContainer elevation={0}>
          <Box sx={{ display: "flex", gap: "64px" }}>
            {/* Main Content */}
            <Box sx={{ flex: 1 }}>
              {/* Project Header */}
              <Box sx={{ mb: 4 }}>
                <ProjectTitle>{formData.title || "Título do projeto aqui"}</ProjectTitle>
                <ProjectDate>{getCurrentDate()}</ProjectDate>
              </Box>

              {/* Project Details */}
              <Stack spacing={4}>
                {/* Description */}
                <Box>
                  <SectionLabel>Descrição de projeto:</SectionLabel>
                  <SectionContent>
                    {formData.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do iusmod tempor incididunt ut labore et dolore magna aliqua.\n\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\n\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."}
                  </SectionContent>
                </Box>

                {/* Location */}
                <Box>
                  <SectionLabel>Localização:</SectionLabel>
                  <SectionContent>
                    {formData.serviceType === "remote" ? "Remoto" : "Belém/PA"}
                  </SectionContent>
                </Box>

                {/* Contact Information */}
                <Box>
                  <SectionLabel>Informações para contato:</SectionLabel>
                  <SectionContent>
                    <strong>Nome do solicitante</strong>: {formData.fullName || "Fernanda Monteiro"}
                    <br />
                    <strong>Telefone para contato</strong>: +55 {formData.phone || "(091) 9 1234-5678"}
                    <br />
                    <strong>E-mail</strong>: {formData.email || "fernandamonteiro@email.com.br"}
                  </SectionContent>
                </Box>
              </Stack>

              <Divider sx={{ my: 4, borderColor: "#B0C7E6" }} />

              {/* Skills */}
              <Box>
                <SectionLabel>Habilidades desejadas</SectionLabel>
                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                  {getSkillNames().map((skillName, index) => (
                    <SkillChip key={index} label={skillName} />
                  ))}
                </Stack>
              </Box>
            </Box>

            {/* Info Sidebar */}
            <InfoSidebar>
              <Box sx={{ alignSelf: "stretch" }}>
                <InfoTitle>Informações extras</InfoTitle>
                
                <Stack spacing={3} sx={{ alignSelf: "stretch" }}>
                  <InfoRow>
                    <InfoLabel>Categoria:</InfoLabel>
                    <InfoValue>
                      {freelancerTypes.find(type => type.id === formData.freelancerTypeId)?.name || "Desenvolvimento"}
                    </InfoValue>
                  </InfoRow>

                  <InfoRow>
                    <InfoLabel>Subcategoria:</InfoLabel>
                    <InfoValue>Sites</InfoValue>
                  </InfoRow>

                  <InfoRow>
                    <InfoLabel>Orçamento:</InfoLabel>
                    <InfoValue>{formatBudget()}</InfoValue>
                  </InfoRow>

                  <InfoRow>
                    <InfoLabel>Prazo:</InfoLabel>
                    <InfoValue>
                      {formData.deadline ? deadlineMap[formData.deadline] : "A combinar"}
                    </InfoValue>
                  </InfoRow>
                </Stack>

                {(formData.files && formData.files.length > 0) || true && (
                  <Box sx={{ mt: 3, alignSelf: "stretch" }}>
                    <AttachmentsLink onClick={handleViewAttachments}>
                      Ver anexos do projeto
                    </AttachmentsLink>
                  </Box>
                )}
              </Box>

              <Box sx={{ alignItems: "center", alignSelf: "stretch", gap: "24px", display: "flex", flexDirection: "column" }}>
                <ConnectButton startIcon={<Group />}>
                  Conectar Lead
                </ConnectButton>
                
                <Divider sx={{ borderColor: "#B0C7E6", alignSelf: "stretch" }} />
                
                <QuestionText>Dúvidas? Faça uma pergunta</QuestionText>
              </Box>
            </InfoSidebar>
          </Box>
        </ProjectContainer>

        {/* Bottom Description */}
        <BottomDescription>
          Ao clicar em 'Publicar Projeto', seu pedido será encaminhado para
          profissionais qualificados em sua região, que entrarão em contato para
          apresentar seus orçamentos.
        </BottomDescription>

        {/* Action Buttons */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <ActionButton 
            buttonVariant="secondary" 
            onClick={handleDiscardProject}
            startIcon={<Delete />}
          >
            Descartar projeto
          </ActionButton>
          
          <ActionButton 
            buttonVariant="primary" 
            onClick={handlePublishProject}
            disabled={isSubmitting}
            startIcon={<Login />}
          >
            {isSubmitting ? "Publicando..." : "Publicar projeto"}
          </ActionButton>
        </Stack>
      </Box>
    </DashboardLayout>
  );
}
