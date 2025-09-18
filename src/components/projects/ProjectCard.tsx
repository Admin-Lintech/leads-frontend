import { useState } from "react";
import { Box, Stack, IconButton } from "@mui/material";
import {
  EmojiEvents,
  ReportProblem,
  KeyboardArrowUp,
  KeyboardArrowDown,
  ArrowForward,
} from "@mui/icons-material";
import { formatDate } from "@/utils/dateFormat";
import {
  ExpandButton,
  MoreDetailsButton,
  ProjectCardContainer,
  ProjectDate,
  ProjectDescription,
  ProjectLocation,
  ProjectTitle,
} from "./card/card.style";
import { SkillChip } from "./styles";
import type { Job } from "@/models/job";

interface ProjectCardProps {
  project: Job & { user: any };
  onViewDetails: () => void;
  onReport?: () => void;
}

export default function ProjectCard({ project, onViewDetails, onReport }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const maxLengthDefault = 20;

  const truncateText = (text: string, maxLength: number = maxLengthDefault) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength);
  };

  const shouldShowExpandButton = (text: string, maxLength: number = maxLengthDefault) => {
    return text.length > maxLength;
  };

  const getLocation = () => {
    return project.is_digital ? "Remoto" : project.user.state || "Local não especificado";
  };

  const getSkillTags = () => {
    const skills = project.selected_skills?.map((skill) => skill.name) || [];
    const location = project.is_digital ? "Remoto" : "Local";
    const category = project.freelancer_type?.name || "Categoria";

    return [location, category, ...skills.slice(0, 2)];
  };

  const isReported = Boolean(project.hasReporter === 1 || project.hasReporter === true);

  return (
    <ProjectCardContainer>
      {/* Header do projeto */}
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
        <Box sx={{ flex: 1 }}>
          <ProjectTitle>{project.title}</ProjectTitle>
          <ProjectLocation>{getLocation()}</ProjectLocation>
        </Box>

        {/* Ícones de award e report */}
        <Stack direction="row" spacing={1}>
          {/* Report icon - funcional para denúncias */}
          {onReport && (
            <IconButton
              size="small"
              onClick={() => {
                if (!isReported && onReport) onReport();
              }}
              disabled={isReported}
              title={isReported ? "Você já fez uma denúncia para este projeto" : undefined}
              sx={{
                color: isReported ? "rgba(179,38,30,0.5)" : "#B3261E",
                "&:hover": {
                  backgroundColor: isReported ? "transparent" : "rgba(179, 38, 30, 0.1)",
                },
              }}
            >
              <ReportProblem fontSize="small" />
            </IconButton>
          )}
        </Stack>
      </Stack>

      {/* Descrição do projeto */}
      <ProjectDescription>
        {isExpanded ? project.description : truncateText(project.description)}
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
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mt: 2,
          minHeight: "40px",
        }}
      >
        {/* Tags/Skills - sempre à esquerda */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 0.5,
            flex: "1 1 auto",
            minWidth: 0,
          }}
        >
          {getSkillTags().map((tag, index) => (
            <SkillChip key={index} label={tag} size="small" />
          ))}
        </Box>

        {/* Botão Mais Detalhes - sempre à direita */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            flexShrink: 0,
          }}
        >
          <MoreDetailsButton onClick={onViewDetails}>
            Mais detalhes
            <ArrowForward sx={{ ml: 1, fontSize: "16px" }} />
          </MoreDetailsButton>
        </Box>
      </Box>
    </ProjectCardContainer>
  );
}
