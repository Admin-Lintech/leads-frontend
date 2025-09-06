import { Box, Typography, Divider, Stack } from "@mui/material";
import { Group, Edit, Delete, Login } from "@mui/icons-material";
import { formatCurrentDate } from "@/utils/dateFormat";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/stores";
import type { FreelancerType } from "@/models/freelancerType";
import {
  ProjectContainer,
  ProjectTitle,
  ProjectDate,
  SectionLabel,
  SectionContent,
  SkillChip,
  InfoSidebar,
  InfoTitle,
  InfoRow,
  InfoLabel,
  InfoValue,
  AttachmentsLink,
  ConnectButton,
  BottomDescription,
  ActionButton,
} from "./styles";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { createJob, mapFormDataToJobData } from "@/stores/project/projectAction";
import { formatBudget } from "@/utils/budget";

// Styled Components

// Mapear valores para exibição
const deadlineMap = {
  asap: "O mais rápido possível",
  "15-days": "Nos próximos 15 dias",
  month: "No próximo mês",
  flexible: "Tenho flexibilidade",
};

const experienceMap = {
  assistant: "Assistente",
  junior: "Júnior",
  mid: "Pleno",
  senior: "Sênior",
  all: "Todos",
};

const targetTypeMap = {
  person: "Pessoa física",
  enterprise: "Empresa",
};

const serviceTypeMap = {
  local: "Presencial",
  remote: "Remoto",
};

interface ProjectPreviewProps {
  onEdit: () => void;
  formData: any;
  freelancerTypes: FreelancerType[];
  isSubmitting: boolean;
}

export default function ProjectPreview({
  onEdit,
  formData,
  freelancerTypes,
  isSubmitting,
}: ProjectPreviewProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Função para obter nomes das skills
  const getSkillNames = () => {
    const freelancerType = freelancerTypes.find(
      (type: FreelancerType) => type.id === formData.freelancerTypeId
    );
    if (!freelancerType) return ["Selecione skills"];

    return formData.skills
      .map(
        (skillId: number) => freelancerType.skills.find((skill: any) => skill.id === skillId)?.name
      )
      .filter(Boolean) as string[];
  };

  const handlePublishProject = async () => {
    // Mapear dados do formulário para o formato esperado pelo backend
    const jobData = mapFormDataToJobData(formData);

    console.log("Enviando dados para o backend:", jobData);

    // Fazer chamada para o backend
    const createdJob = await dispatch(createJob(jobData)).unwrap();

    console.log("Projeto criado com sucesso:", createdJob);

    // Mostrar mensagem de sucesso

    // Navegar para página de projetos ou dashboard
    navigate(DashboardRoutes.DASHBOARD_HOME);
  };

  const handleDiscardProject = () => {
    navigate(DashboardRoutes.DASHBOARD_HOME);
  };

  const handleViewAttachments = () => {
    // Implementar visualização de anexos
    console.log("Visualizar anexos:", formData.files);
  };

  return (
    <Box>
      {/* Project Preview - Single Card with Sidebar */}
      <ProjectContainer elevation={0}>
        <Box sx={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
          <Box sx={{ flex: "1 1 50%", minWidth: 0 }}>
            {/* Project Header */}
            <Box sx={{ mb: 4 }}>
              <ProjectTitle>{formData.title || "Título do projeto aqui"}</ProjectTitle>
              <ProjectDate>{formatCurrentDate()}</ProjectDate>
            </Box>

            {/* Project Details */}
            <Stack spacing={4}>
              {/* Description */}
              <Box>
                <SectionLabel>Descrição de projeto:</SectionLabel>
                <SectionContent>
                  {formData.description || "Descrição do projeto será exibida aqui..."}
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
                  <strong>Nome do solicitante</strong>: {formData.fullName || "Nome não informado"}
                  <br />
                  <strong>Telefone para contato</strong>: +55{" "}
                  {formData.phone || "Telefone não informado"}
                  <br />
                  <strong>E-mail</strong>: {formData.email || "Email não informado"}
                  <br />
                  <a href="#ver-anexos">Ver anexos do projeto</a>
                </SectionContent>
              </Box>
            </Stack>

            <Divider sx={{ my: 4, borderColor: "#B0C7E6" }} />

            {/* Skills */}
            <Box>
              <SectionLabel>Habilidades desejadas</SectionLabel>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                {getSkillNames().length > 0 ? (
                  getSkillNames().map((skillName, index) => (
                    <SkillChip key={index} label={skillName} />
                  ))
                ) : (
                  <Typography color="textSecondary">Nenhuma habilidade selecionada</Typography>
                )}
              </Stack>
            </Box>
          </Box>

          {/* Info Sidebar - 50% */}
          <InfoSidebar>
            <Box>
              <InfoTitle>Informações extras</InfoTitle>

              <Stack spacing={2}>
                <InfoRow>
                  <InfoLabel>Categoria:</InfoLabel>
                  <InfoValue>
                    {freelancerTypes.find((type) => type.id === formData.freelancerTypeId)?.name ||
                      "Não selecionada"}
                  </InfoValue>
                </InfoRow>

                <InfoRow>
                  <InfoLabel>Orçamento:</InfoLabel>
                  <InfoValue>{formatBudget(formData.budget)}</InfoValue>
                </InfoRow>

                <InfoRow>
                  <InfoLabel>Prazo:</InfoLabel>
                  <InfoValue>
                    {formData.deadline
                      ? deadlineMap[formData.deadline as keyof typeof deadlineMap]
                      : "Não informado"}
                  </InfoValue>
                </InfoRow>

                <InfoRow>
                  <InfoLabel>Nível de experiência:</InfoLabel>
                  <InfoValue>
                    {formData.experiencie
                      ? experienceMap[formData.experiencie as keyof typeof experienceMap]
                      : "Não informado"}
                  </InfoValue>
                </InfoRow>

                <InfoRow>
                  <InfoLabel>Para quem é o serviço:</InfoLabel>
                  <InfoValue>
                    {formData.targetType
                      ? targetTypeMap[formData.targetType as keyof typeof targetTypeMap]
                      : "Não informado"}
                  </InfoValue>
                </InfoRow>

                <InfoRow>
                  <InfoLabel>Tipo de serviço:</InfoLabel>
                  <InfoValue>
                    {formData.serviceType
                      ? serviceTypeMap[formData.serviceType as keyof typeof serviceTypeMap]
                      : "Não informado"}
                  </InfoValue>
                </InfoRow>
              </Stack>

              {formData.files && formData.files.length > 0 && (
                <Box sx={{ mt: 2, textAlign: "center" }}>
                  <AttachmentsLink onClick={handleViewAttachments}>
                    Ver anexos do projeto ({formData.files.length})
                  </AttachmentsLink>
                </Box>
              )}
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <ConnectButton startIcon={<Group />}>Conectar Lead</ConnectButton>

              <Divider sx={{ borderColor: "#B0C7E6" }} />
            </Box>
          </InfoSidebar>
        </Box>
      </ProjectContainer>

      {/* Bottom Description */}
      <BottomDescription>
        Ao clicar em 'Publicar Projeto', seu pedido será encaminhado para profissionais qualificados
        em sua região, que entrarão em contato para apresentar seus orçamentos.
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

        <Stack direction="row" spacing={2}>
          <ActionButton buttonVariant="edit" onClick={onEdit} startIcon={<Edit />}>
            Editar projeto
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
      </Stack>
    </Box>
  );
}
