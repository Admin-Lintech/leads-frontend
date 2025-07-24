import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  Button,
  useTheme,
} from "@mui/material";
import { EmojiEvents, ReportProblem, LocationOn, Schedule } from "@mui/icons-material";
import { mockProjects } from "@/data/userConnectionsData";

export default function Projects() {
  const [sortBy, setSortBy] = useState("recent");
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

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

  return (
    <Box
      sx={{
        maxWidth: "var(--layout-dashboard-max-width)",
        margin: "0 auto",
        px: 2,
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          my: 5,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: "var(--layout-base-color)",
            fontWeight: 800,
          }}
        >
          Projetos publicados
        </Typography>

        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography
            variant="body2"
            sx={{
              color: "var(--layout-base-color)",
              fontSize: "0.75rem",
            }}
          >
            Ordenar por
          </Typography>
          <FormControl size="small">
            <Select
              value={sortBy}
              onChange={handleSortChange}
              sx={{
                bgcolor: "var(--layout-base-color)",
                color: "#fff",
                borderRadius: "20px",
                fontSize: "0.875rem",
                fontWeight: 100,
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
              <MenuItem value="location">Por localização</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      {/* Projects Container */}
      <Box
        sx={{
          bgcolor: "#E6EDF7",
          borderRadius: "18px",
          p: 3.5,
        }}
      >
        <Stack spacing={2}>
          {mockProjects.map((project) => (
            <Card
              key={project.id}
              sx={{
                border: "1px solid var(--layout-base-color-light)",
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
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontSize: "1.125rem",
                        fontWeight: 900,
                        color: "var(--layout-base-color-dark)",
                        mb: 0.5,
                      }}
                    >
                      {project.title}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <LocationOn
                        sx={{
                          fontSize: "0.875rem",
                          color: "var(--layout-base-color-dark)",
                        }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: "0.75rem",
                          fontWeight: 900,
                          color: "var(--layout-base-color-dark)",
                        }}
                      >
                        {project.location}
                      </Typography>
                    </Stack>
                  </Box>

                  <Stack direction="row" spacing={1}>
                    {project.hasAward && (
                      <IconButton size="small" sx={{ color: "var(--layout-base-color)" }}>
                        <EmojiEvents />
                      </IconButton>
                    )}
                    {project.hasReport && (
                      <IconButton size="small" sx={{ color: "#dc3545" }}>
                        <ReportProblem />
                      </IconButton>
                    )}
                  </Stack>
                </Stack>

                {/* Description */}
                <Typography
                  variant="body2"
                  sx={{
                    color: "var(--layout-base-color)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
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
                        fontSize: "0.8125rem",
                        color: "var(--layout-base-color)",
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
                      fontSize: "0.75rem",
                      color: "var(--layout-base-color-dark)",
                    }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: "0.625rem",
                      color: "var(--layout-base-color-dark)",
                    }}
                  >
                    Postado em {project.datePosted}
                  </Typography>
                </Stack>

                {/* Tags and More Details */}
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={1}
                >
                  <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                    {project.tags.map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        size="small"
                        sx={{
                          bgcolor: "var(--layout-base-color)",
                          color: "#fff",
                          fontSize: "0.625rem",
                          height: 24,
                          borderRadius: "5px",
                          "& .MuiChip-label": {
                            px: 1,
                          },
                        }}
                      />
                    ))}
                  </Stack>

                  <Button
                    variant="text"
                    size="small"
                    sx={{
                      color: "var(--layout-base-color)",
                      textDecoration: "underline",
                      fontSize: "0.75rem",
                      textTransform: "none",
                      p: 0,
                      minWidth: "auto",
                      "&:hover": {
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    Mais Detalhes
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
