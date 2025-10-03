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

  return (
    <Box>
      {/* Project Preview - Single Card with Sidebar */}
      <ProjectContainer elevation={0}>
        <Box 
          sx={{ 
            display: "flex", 
            gap: { xs: 0, md: "32px" }, 
            alignItems: "flex-start",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box sx={{ 
            flex: { xs: "1 1 100%", md: "1 1 50%" }, 
            minWidth: 0,
            width: { xs: "100%", md: "auto" },
          }}>
            {/* Project Header */}
            <Box sx={{ mb: { xs: 3, md: 4 } }}>
              <ProjectTitle>{formData.title || "Título do projeto aqui"}</ProjectTitle>
              <ProjectDate>{formatCurrentDate()}</ProjectDate>
            </Box>

            {/* Project Details */}
            <Stack spacing={{ xs: 3, md: 4 }}>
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

            <Divider sx={{ 
              my: { xs: 3, md: 4 }, 
              borderColor: "#B0C7E6",
              display: { xs: "block", md: "block" },
            }} />

            {/* Skills */}
            <Box>
              <SectionLabel>Habilidades desejadas</SectionLabel>
              <Stack 
                direction="row" 
                spacing={1} 
                sx={{ 
                  mt: 2,
                  flexWrap: "wrap",
                  gap: { xs: 1, md: 1 },
                }}
              >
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
          <InfoSidebar sx={{ flex: { xs: "1 1 100%", md: "1 1 50%" } }}>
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
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: "#000", mb: 1 }}>
                    Anexos do projeto ({formData.files.length}):
                  </Typography>
                  <Stack spacing={1}>
                    {formData.files.map((file: File, index: number) => (
                      <Box
                        key={index}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          color: "#004AAD",
                        }}
                      >
                        <Typography variant="body2">
                          📎 {file.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ({(file.size / 1024).toFixed(2)} KB)
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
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
            {/* Description at bottom - Full Width */}
      <ProjectContainer elevation={0} sx={{ mt: { xs: 2, md: 3 } }}>
        <BottomDescription>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut porta tellus eu
          molestie convallis. Pellentesque habitant morbi tristique senectus et netus et
          malesuada fames ac turpis egestas. Sed maximus accumsan felis quis cursus.
          Pellentesque varius sem vitae maximus luctus. Nam sed enim in augue vestibulum
          tempor vel eu quam. Ut id magna ut lacus posuere hendrerit non eget urna.
        </BottomDescription>
      </ProjectContainer>

      {/* Action Buttons - Full Width */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: { xs: 2, md: 3 } }}>
        <ActionButton
          buttonVariant="secondary"
          onClick={handleDiscardProject}
          startIcon={<Delete />}
          sx={{ 
            display: { xs: "none", sm: "flex" }
          }}
        >
          Descartar projeto
        </ActionButton>

        <Stack 
          direction={{ xs: "column", sm: "row" }} 
          spacing={2} 
          sx={{ 
            width: { xs: "100%", sm: "auto" },
            justifyContent: { xs: "stretch", sm: "flex-end" }
          }}
        >
          <ActionButton 
            buttonVariant="edit" 
            onClick={onEdit} 
            startIcon={<Edit />}
            sx={{ 
              flex: { xs: "1", sm: "auto" },
              order: { xs: 1, sm: 0 }
            }}
          >
            Editar projeto
          </ActionButton>

          <ActionButton
            buttonVariant="primary"
            onClick={handlePublishProject}
            disabled={isSubmitting}
            startIcon={<Login />}
            sx={{ 
              flex: { xs: "1", sm: "auto" },
              order: { xs: 2, sm: 1 }
            }}
          >
            {isSubmitting ? "Publicando..." : "Publicar projeto"}
          </ActionButton>
        </Stack>
      </Stack>

      {/* Mobile Discard Button */}
      <Box sx={{ display: { xs: "block", sm: "none" }, mt: 2 }}>
        <ActionButton
          buttonVariant="secondary"
          onClick={handleDiscardProject}
          startIcon={<Delete />}
          sx={{ width: "100%" }}
        >
          Descartar projeto
        </ActionButton>
      </Box>
    </Box>
  );
}
