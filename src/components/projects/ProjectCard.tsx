import { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Chip,
  IconButton,
  Button,
  Card,
  styled,
} from "@mui/material";
import {
  EmojiEvents,
  ReportProblem,
  KeyboardArrowUp,
  KeyboardArrowDown,
} from "@mui/icons-material";
import type { Job } from "@/api/jobsApi";

// Styled Components baseados no design do Figma
const ProjectCardContainer = styled(Card)(() => ({
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  padding: "24px",
  boxShadow: "none",
  "&:hover": {
    boxShadow: "0px 2px 8px rgba(0, 74, 173, 0.1)",
  },
}));

const ProjectTitle = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "24px",
  color: "#001A3D",
  marginBottom: "4px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

const ProjectLocation = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#00214E",
  marginBottom: "24px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

const ProjectDescription = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#00214E",
  lineHeight: "1.5",
  letterSpacing: "-2%",
  marginBottom: "8px",
}));

const ProjectDate = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "12px",
  color: "#00214E",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  marginBottom: "8px",
}));

const SkillChip = styled(Chip)(() => ({
  backgroundColor: "#004AAD",
  color: "#E6EDF7",
  borderRadius: "8px",
  fontSize: "14px",
  fontWeight: 400,
  height: "28px",
  "& .MuiChip-label": {
    padding: "0 12px",
  },
}));

const MoreDetailsButton = styled(Button)(() => ({
  color: "#004AAD",
  textDecoration: "underline",
  fontSize: "20px",
  fontWeight: 400,
  textTransform: "none",
  padding: "8px 12px",
  borderRadius: "12px",
  minWidth: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "transparent",
    textDecoration: "none",
  },
}));

const ExpandButton = styled(Button)(() => ({
  color: "#004AAD",
  textDecoration: "underline",
  fontSize: "14px",
  fontWeight: 400,
  textTransform: "none",
  padding: 0,
  minWidth: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "transparent",
    textDecoration: "none",
  },
}));

interface ProjectCardProps {
  project: Job;
  onViewDetails: () => void;
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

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

  // Função para truncar texto
  const truncateText = (text: string, maxLength: number = 200) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength);
  };

  // Função para determinar se deve mostrar botão expandir
  const shouldShowExpandButton = (text: string, maxLength: number = 200) => {
    return text.length > maxLength;
  };

  // Função para obter localização
  const getLocation = () => {
    return project.is_digital ? "Remoto" : "Belém - Pará";
  };

  // Função para obter skills como tags
  const getSkillTags = () => {
    const skills = project.selected_skills?.map(skill => skill.name) || [];
    const location = project.is_digital ? "Remoto" : "Local";
    const category = project.freelancer_type?.name || "Categoria";
    
    return [location, category, ...skills.slice(0, 2)]; // Limitar a 4 tags total
  };

  return (
    <ProjectCardContainer>
      {/* Header do projeto */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
        sx={{ mb: 3 }}
      >
        <Box sx={{ flex: 1 }}>
          <ProjectTitle>{project.title}</ProjectTitle>
          <ProjectLocation>{getLocation()}</ProjectLocation>
        </Box>

        {/* Ícones de award e report */}
        <Stack direction="row" spacing={1}>
          {/* Award icon - poderia ser baseado em alguma lógica do projeto */}
          <IconButton size="small" sx={{ color: "#004AAD" }}>
            <EmojiEvents fontSize="small" />
          </IconButton>
          
          {/* Report icon - poderia ser baseado em alguma lógica do projeto */}
          <IconButton size="small" sx={{ color: "#B3261E" }}>
            <ReportProblem fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      {/* Descrição do projeto */}
      <ProjectDescription>
        {isExpanded 
          ? project.description 
          : truncateText(project.description)
        }
        {shouldShowExpandButton(project.description) && (
          <>
            {!isExpanded && " mollit ani..."}
            <Box component="span" sx={{ ml: 1 }}>
              <ExpandButton
                onClick={() => setIsExpanded(!isExpanded)}
                endIcon={isExpanded ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
              >
                {isExpanded ? "Recolher" : "Expandir"}
              </ExpandButton>
            </Box>
          </>
        )}
      </ProjectDescription>

      {/* Data de postagem */}
      <ProjectDate>{formatDate(project.created_at)}</ProjectDate>

      {/* Footer com tags e botão de detalhes */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
        sx={{ mt: 2 }}
      >
        {/* Tags/Skills */}
        <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
          {getSkillTags().map((tag, index) => (
            <SkillChip
              key={index}
              label={tag}
              size="small"
            />
          ))}
        </Stack>

        {/* Botão Mais Detalhes */}
        <MoreDetailsButton onClick={onViewDetails}>
          Mais detalhes
        </MoreDetailsButton>
      </Stack>
    </ProjectCardContainer>
  );
}
