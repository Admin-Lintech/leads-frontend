import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Stack,
  Checkbox,
  FormControlLabel,
  TextField,
  Chip,
  Button,
  IconButton,
} from "@mui/material";
import { useDebounce } from "@/hooks/useDebounce";
import { useAppSelector } from "@/stores";
import { type StateLocation } from "@/stores/state";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import type { FreelancerType } from "@/models/freelancerType";

interface ProjectFiltersProps {
  filters: IProjectFilters | undefined;
  onFiltersChange: (filters: IProjectFilters) => void;
  freelancerTypes: FreelancerType[];
}

const PROJECT_TYPES = [
  { id: "featured", label: "Em destaque" },
  { id: "urgent", label: "Urgentes" },
  { id: "recent", label: "Mais recentes" },
  { id: "all", label: "Todos" },
];

const EXPERIENCE_LEVELS = [
  { id: "assistant", label: "Assistente" },
  { id: "junior", label: "Júnior" },
  { id: "mid", label: "Pleno" },
  { id: "senior", label: "Sênior" },
  { id: "all", label: "Todos" },
];

const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  filters,
  onFiltersChange,
  freelancerTypes,
}) => {
  const [locations, setLocations] = useState<StateLocation[]>([]);
  const [keywordValue, setKeywordValue] = useState(filters?.keywords);
  const [showAllLocations, setShowAllLocations] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const { states, formattedStates } = useAppSelector((state) => state.states);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    try {
      const locationsWithRemote = [{ id: "remote", label: "Remoto" }, ...formattedStates];
      setLocations(locationsWithRemote);
    } catch (error) {
      setLocations([
        { id: "remote", label: "Remoto" },
        { id: "error", label: "error-not-found" },
      ]);
    }
  }, [states]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1200);
      setIsExpanded(window.innerWidth >= 1200);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Só aplicar padrões se não houver filtros de localização definidos
    if (!filters?.locations?.length && locations.length > 0 && user?.state) {
      const defaultLocations = ["remote"];

      // Buscar o estado do usuário na lista de formattedStates
      const userStateFormatted = formattedStates.find(
        (state) =>
          state.label.toLowerCase().includes(user.state!.toLowerCase()) ||
          user.state!.toLowerCase().includes(state.label.toLowerCase())
      );

      if (userStateFormatted) {
        defaultLocations.push(userStateFormatted.id);
      }

      // Aplicar as localizações padrão
      updateFilters({
        ...(filters || {}),
        locations: defaultLocations,
      } as IProjectFilters);
    }
  }, [locations, user?.state, formattedStates, filters?.locations]);

  const getVisibleLocations = () => {
    const selected = locations.filter((loc) => filters?.locations?.includes(loc.id));
    const unselected = locations.filter((loc) => !filters?.locations?.includes(loc.id));
    const reordered = [...selected, ...unselected];

    if (showAllLocations) {
      return reordered;
    }

    return reordered.slice(0, 5);
  };

  const visibleLocations = getVisibleLocations();
  const hasMoreLocations = locations.length > 5;

  const getVisibleCategories = () => {
    const selected = freelancerTypes.filter((type) => filters?.categories?.includes(type.id));
    const unselected = freelancerTypes.filter((type) => !filters?.categories?.includes(type.id));
    const reordered = [...selected, ...unselected];

    if (showAllCategories) {
      return reordered;
    }

    return reordered.slice(0, 5);
  };

  const visibleCategories = getVisibleCategories();
  const hasMoreCategories = freelancerTypes.length > 5;

  // Atualizar filtros
  const updateFilters = (newFilters: IProjectFilters) => {
    if (filters) onFiltersChange({ ...filters, ...newFilters });
    else onFiltersChange({ ...newFilters });
  };

  // Gerenciar seleção múltipla para strings
  const toggleStringArrayFilter = (array: string[], value: string, key: keyof IProjectFilters) => {
    const safeArray = array || [];
    const newArray = safeArray.includes(value)
      ? safeArray.filter((item) => item !== value)
      : [...safeArray, value];

    updateFilters({ [key]: newArray } as any);
  };

  // Gerenciar seleção múltipla para números
  const toggleNumberArrayFilter = (array: number[], value: number, key: keyof IProjectFilters) => {
    const safeArray = array || [];
    const newArray = safeArray.includes(value)
      ? safeArray.filter((item) => item !== value)
      : [...safeArray, value];

    updateFilters({ [key]: newArray } as any);
  };

  // Debounce para atualizar keywords (300ms delay)
  const debouncedUpdateKeywords = useDebounce((keywords: string) => {
    updateFilters({ ...filters, keywords } as any);
  }, 300);

  // Submeter keywords quando o usuário parar de digitar
  useEffect(() => {
    if (keywordValue && keywordValue !== filters?.keywords) {
      debouncedUpdateKeywords(keywordValue);
    }
  }, [keywordValue, filters?.keywords, debouncedUpdateKeywords]);

  // Remover keyword específica
  const removeKeyword = (keyword: string) => {
    const currentKeywords = filters?.keywords || "";
    const keywords = currentKeywords
      .split(" ")
      .filter((k) => k !== keyword)
      .join(" ")
      .trim();

    setKeywordValue(keywords);
    updateFilters({ ...filters, keywords } as IProjectFilters);
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: { xs: "100%", lg: "368px" },
        minWidth: 0,
        backgroundColor: "#FCFDFF",
        border: "1px solid #B0C7E6",
        borderRadius: "12px",
        padding: { xs: "16px", md: "24px" },
        display: "flex",
        flexDirection: "column",
        gap: { xs: "16px", md: "24px" },
        height: isMobile && !isExpanded ? "64px" : "auto",
        boxSizing: "border-box",
        overflow: "hidden",
        transition: "all 0.3s ease-in-out",
      }}
    >
      {/* Cabeçalho com botão de expandir */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: isMobile ? 0 : 2,
        }}
      >
        <Typography sx={{ fontSize: { xs: "18px", md: "20px" }, fontWeight: 500 }}>
          Filtros
        </Typography>
        {isMobile && (
          <IconButton
            onClick={() => setIsExpanded(!isExpanded)}
            sx={{ color: "#004AAD", p: 0 }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{
                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease'
              }}
            >
              <path d="M7.41 8.59L12 13.17L16.59 8.59L18 10L12 16L6 10L7.41 8.59Z" fill="currentColor" />
            </svg>
          </IconButton>
        )}
      </Box>

      {/* Container do conteúdo com animação */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: "16px", md: "24px" },
          overflow: 'hidden',
          maxHeight: isMobile ? (isExpanded ? '2000px' : '0px') : 'none',
          opacity: isMobile ? (isExpanded ? 1 : 0) : 1,
          transition: 'all 0.3s ease-in-out',
        }}
      >
        {/* Palavras-chaves */}
        <Stack spacing={1.5}>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
              color: "#001A3D",
            }}
          >
            Palavras-chaves
          </Typography>

          <TextField
            fullWidth
            placeholder="Informática"
            value={keywordValue}
            onChange={(e) => setKeywordValue(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "#E6EDF7",
                borderRadius: "12px",
                border: "1px solid #B0C7E6",
                padding: "12px 16px",
                fontSize: "14px",
                fontFamily: "Roboto",
                "& fieldset": {
                  border: "none",
                },
                "&:hover fieldset": {
                  border: "none",
                },
                "&.Mui-focused fieldset": {
                  border: "none",
                },
              },
              "& .MuiOutlinedInput-input": {
                padding: 0,
                color: "#004AAD",
              },
            }}
          />

          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 100,
              fontSize: "10px",
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
              color: "#001A3D",
            }}
          >
            Pesquise projetos por palavras-chaves separadas. Pelo titulo ou descrição do projeto.
          </Typography>

          {/* Tags das palavras-chaves */}
          {filters?.keywords && filters.keywords.trim() && (
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {filters.keywords
                .split(" ")
                .filter(Boolean)
                .map((keyword, index) => (
                  <Chip
                    key={`keyword-${keyword}-${index}`}
                    label={keyword}
                    onDelete={() => removeKeyword(keyword)}
                    sx={{
                      backgroundColor: "#004AAD",
                      color: "#E6EDF7",
                      borderRadius: "100px",
                      padding: "8px 12px",
                      fontSize: "14px",
                      fontFamily: "Roboto",
                      "& .MuiChip-deleteIcon": {
                        color: "#E6EDF7",
                        fontSize: "16px",
                      },
                    }}
                  />
                ))}
            </Stack>
          )}
        </Stack>

        {/* Localização */}
        <Stack spacing={1.5}>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
              color: "#001A3D",
            }}
          >
            Localização
          </Typography>

          <Stack spacing={1}>
            {visibleLocations?.map((location, index) => (
              <FormControlLabel
                key={`location-${location.id}-${index}`}
                control={
                  <Checkbox
                    checked={filters?.locations?.includes(location.id) ?? false}
                    onChange={() =>
                      toggleStringArrayFilter(filters?.locations || [], location.id, "locations")
                    }
                    sx={{
                      color: "#004AAD",
                      padding: 0,
                      marginRight: "4px",
                      "& .MuiSvgIcon-root": {
                        fontSize: "20px",
                      },
                      "&.Mui-checked": {
                        color: "#004AAD",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontFamily: "Roboto",
                      fontWeight: 400,
                      fontSize: "16px",
                      lineHeight: "1.171875em",
                      letterSpacing: "-2%",
                      color: "#002C68",
                    }}
                  >
                    {location.label}
                  </Typography>
                }
                sx={{
                  margin: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              />
            ))}

            {hasMoreLocations && (
              <Button
                variant="text"
                onClick={() => setShowAllLocations(!showAllLocations)}
                sx={{
                  fontFamily: "Roboto",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "1.171875em",
                  letterSpacing: "-2%",
                  color: "#004AAD",
                  textTransform: "none",
                  justifyContent: "flex-start",
                  padding: 0,
                  minWidth: "auto",
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
                }}
              >
                {showAllLocations ? "Mostrar menos" : "Mostrar mais"}
              </Button>
            )}

            {/* <Link
              href="#"
              underline="none"
              sx={{
                fontFamily: "Roboto",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "1.171875em",
                letterSpacing: "-2%",
                color: "#004AAD",
                cursor: "pointer",
                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              Ver mapa
            </Link> */}
          </Stack>
        </Stack>

        {/* Categorias */}
        <Stack spacing={1.5}>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
              color: "#001A3D",
            }}
          >
            Categorias
          </Typography>

          <Stack spacing={1}>
            {Array.isArray(visibleCategories) &&
              visibleCategories.map((type, index) => (
                <FormControlLabel
                  key={`freelancer-${type.id}-${index}`}
                  control={
                    <Checkbox
                      checked={filters?.categories?.includes(type.id)}
                      onChange={() =>
                        toggleNumberArrayFilter(filters?.categories!, type.id, "categories")
                      }
                      sx={{
                        color: "#004AAD",
                        padding: 0,
                        marginRight: "4px",
                        "& .MuiSvgIcon-root": {
                          fontSize: "20px",
                        },
                        "&.Mui-checked": {
                          color: "#004AAD",
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontFamily: "Roboto",
                        fontWeight: 400,
                        fontSize: "16px",
                        lineHeight: "1.171875em",
                        letterSpacing: "-2%",
                        color: "#002C68",
                      }}
                    >
                      {type.name}
                    </Typography>
                  }
                  sx={{
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                />
              ))}

            {hasMoreCategories && (
              <Button
                variant="text"
                onClick={() => setShowAllCategories(!showAllCategories)}
                sx={{
                  fontFamily: "Roboto",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "1.171875em",
                  letterSpacing: "-2%",
                  color: "#004AAD",
                  textTransform: "none",
                  justifyContent: "flex-start",
                  padding: 0,
                  minWidth: "auto",
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
                }}
              >
                {showAllCategories ? "Mostrar menos" : "Todas as categorias"}
              </Button>
            )}
          </Stack>
        </Stack>

        {/* Tipo de projeto */}
        {/* <Stack spacing={1.5}>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
              color: "#001A3D",
            }}
          >
            Tipo de projeto
          </Typography>

          <Stack spacing={1}>
            {PROJECT_TYPES.map((type) => (
              <FormControlLabel
                key={type.id}
                control={
                  <Checkbox
                    checked={filters?.projectTypes?.includes(type.id) ?? false}
                    onChange={() =>
                      toggleStringArrayFilter(filters?.projectTypes || [], type.id, "projectTypes")
                    }
                    sx={{
                      color: "#004AAD",
                      padding: 0,
                      marginRight: "4px",
                      "& .MuiSvgIcon-root": {
                        fontSize: "20px",
                      },
                      "&.Mui-checked": {
                        color: "#004AAD",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontFamily: "Roboto",
                      fontWeight: 400,
                      fontSize: "16px",
                      lineHeight: "1.171875em",
                      letterSpacing: "-2%",
                      color: "#002C68",
                    }}
                  >
                    {type.label}
                  </Typography>
                }
                sx={{
                  margin: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              />
            ))}
          </Stack>
        </Stack> */}

        {/* Nível de experiência */}
        <Stack spacing={1.5}>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 400,
              fontSize: "20px",
              lineHeight: "1.171875em",
              letterSpacing: "-2%",
              color: "#001A3D",
            }}
          >
            Nível de experiência
          </Typography>

          <Stack spacing={1}>
            {EXPERIENCE_LEVELS.map((level, index) => (
              <FormControlLabel
                key={`experience-${level.id}-${index}`}
                control={
                  <Checkbox
                    checked={
                      level.id === "all"
                        ? !filters?.experienceLevels?.length ||
                          filters?.experienceLevels?.includes(level.id)
                        : filters?.experienceLevels?.includes(level.id) ?? false
                    }
                    onChange={() =>
                      toggleStringArrayFilter(
                        filters?.experienceLevels || [],
                        level.id,
                        "experienceLevels"
                      )
                    }
                    sx={{
                      color: "#004AAD",
                      padding: 0,
                      marginRight: "4px",
                      "& .MuiSvgIcon-root": {
                        fontSize: "20px",
                      },
                      "&.Mui-checked": {
                        color: "#004AAD",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontFamily: "Roboto",
                      fontWeight: 400,
                      fontSize: "16px",
                      lineHeight: "1.171875em",
                      letterSpacing: "-2%",
                      color: "#002C68",
                    }}
                  >
                    {level.label}
                  </Typography>
                }
                sx={{
                  margin: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              />
            ))}
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default ProjectFilters;
