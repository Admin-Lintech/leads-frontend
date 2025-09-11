import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Box,
  Typography,
  Stack,
  Checkbox,
  FormControlLabel,
  TextField,
  Chip,
  Button,
} from "@mui/material";
import { useDebounce } from "@/hooks/useDebounce";
import { useAppSelector } from "@/stores";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import type { FreelancerType } from "@/models/freelancerType";

interface ProjectFiltersProps {
  filters: IProjectFilters | undefined;
  onFiltersChange: (filters: IProjectFilters) => void;
  freelancerTypes: FreelancerType[];
}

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
  const [showAllLocations, setShowAllLocations] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const { formattedStates } = useAppSelector((state) => state.states);
  const user = useAppSelector((state) => state.auth.user);

  const memoizedLocations = useMemo(() => {
    try {
      return [{ id: "remote", label: "Remoto" }, ...formattedStates];
    } catch (error) {
      return [
        { id: "remote", label: "Remoto" },
        { id: "belem", label: "Belém" },
        { id: "manaus", label: "Manaus" },
        { id: "rio", label: "Rio de Janeiro" },
        { id: "sao-paulo", label: "São Paulo" },
      ];
    }
  }, [formattedStates]);

  const visibleLocations = useMemo(() => {
    if (showAllLocations) {
      return memoizedLocations;
    }
    
    const remoteOption = memoizedLocations.find((loc) => loc.id === "remote");
    const otherLocations = memoizedLocations.filter((loc) => loc.id !== "remote").slice(0, 4);
    
    return remoteOption ? [remoteOption, ...otherLocations] : otherLocations.slice(0, 5);
  }, [showAllLocations, memoizedLocations]);

  const visibleCategories = useMemo(() => {
    if (showAllCategories) {
      return freelancerTypes;
    }
    return freelancerTypes.slice(0, 5);
  }, [showAllCategories, freelancerTypes]);

  const { hasMoreLocations, hasMoreCategories } = useMemo(() => ({
    hasMoreLocations: memoizedLocations.length > 5,
    hasMoreCategories: freelancerTypes.length > 5,
  }), [memoizedLocations.length, freelancerTypes.length]);

  const stableFilterLocations = useMemo(() => 
    filters?.locations || [], 
    [filters?.locations?.join(',')]
  );

  useEffect(() => {
    if (!stableFilterLocations.length && memoizedLocations.length > 0 && user?.state) {
      const defaultLocations = ["remote"];
      
      const userStateFormatted = formattedStates.find(state => 
        state.label.toLowerCase().includes(user.state!.toLowerCase()) ||
        user.state!.toLowerCase().includes(state.label.toLowerCase())
      );
      
      if (userStateFormatted) {
        defaultLocations.push(userStateFormatted.id);
      }
      
      updateFilters({
        ...(filters || {}),
        locations: defaultLocations,
      } as IProjectFilters);
    }
  }, [memoizedLocations.length, user?.state, formattedStates.length, stableFilterLocations.length]);

  const updateFilters = useCallback((newFilters: IProjectFilters) => {
    if (filters) onFiltersChange({ ...filters, ...newFilters });
    else onFiltersChange({ ...newFilters });
  }, [filters, onFiltersChange]);

  const toggleStringArrayFilter = useCallback((array: string[], value: string, key: keyof IProjectFilters) => {
    const safeArray = array || [];
    const newArray = safeArray.includes(value)
      ? safeArray.filter((item) => item !== value)
      : [...safeArray, value];

    updateFilters({ [key]: newArray } as any);
  }, [updateFilters]);

  const toggleNumberArrayFilter = useCallback((array: number[], value: number, key: keyof IProjectFilters) => {
    const safeArray = array || [];
    const newArray = safeArray.includes(value)
      ? safeArray.filter((item) => item !== value)
      : [...safeArray, value];

    updateFilters({ [key]: newArray } as any);
  }, [updateFilters]);

  const debouncedUpdateKeywords = useDebounce((keywords: string) => {
    updateFilters({ ...filters, keywords } as IProjectFilters);
  }, 300);

  const handleKeywordsChange = useCallback((value: string) => {
    debouncedUpdateKeywords(value);
  }, [debouncedUpdateKeywords]);

  const removeKeyword = useCallback((keyword: string) => {
    const currentKeywords = filters?.keywords || "";
    const keywords = currentKeywords
      .split(" ")
      .filter((k) => k !== keyword)
      .join(" ")
      .trim();

    updateFilters({ ...filters, keywords } as IProjectFilters);
  }, [filters, updateFilters]);

  return (
    <Box
      sx={{
        width: "368px",
        backgroundColor: "#FCFDFF",
        border: "1px solid #B0C7E6",
        borderRadius: "12px",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        height: "fit-content",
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
          value={filters?.keywords || ""}
          onChange={(e) => handleKeywordsChange(e.target.value)}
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
                      ? !filters?.experienceLevels?.length || filters?.experienceLevels?.includes(level.id)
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
  );
};

export default ProjectFilters;
