import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Stack,
  Checkbox,
  FormControlLabel,
  TextField,
  Chip,
  Link,
  CircularProgress,
  Button,
} from "@mui/material";
import { getFreelancerTypes, type FreelancerType } from "@/api/jobsApi";
import { getStates, formatStatesForDisplay, type StateLocation } from "@/api/statesApi";
import { useDebounce } from "@/utils/useDebounce";

// Interfaces para os filtros
export interface ProjectFiltersState {
  keywords: string;
  locations: string[];
  categories: number[]; // IDs dos tipos de freelancer
  projectTypes: string[];
  experienceLevels: string[];
}

interface ProjectFiltersProps {
  filters: ProjectFiltersState;
  onFiltersChange: (filters: ProjectFiltersState) => void;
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

const ProjectFilters: React.FC<ProjectFiltersProps> = ({ filters, onFiltersChange }) => {
  const [freelancerTypes, setFreelancerTypes] = useState<FreelancerType[]>([]);
  const [locations, setLocations] = useState<StateLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [locationsLoading, setLocationsLoading] = useState(true);
  const [keywordValue, setKeywordValue] = useState(filters.keywords);
  const [showAllLocations, setShowAllLocations] = useState(false);

  // Carregar tipos de freelancer da API
  useEffect(() => {
    const loadFreelancerTypes = async () => {
      try {
        const types = await getFreelancerTypes();
        setFreelancerTypes(types);
      } catch (error) {
        console.error("Erro ao carregar tipos de freelancer:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFreelancerTypes();
  }, []);

  // Carregar estados da API
  useEffect(() => {
    const loadStates = async () => {
      try {
        const states = await getStates();
        const formattedStates = formatStatesForDisplay(states);
        // Adicionar opção "Remoto" no início
        const locationsWithRemote = [
          { id: "remote", label: "Remoto" },
          ...formattedStates,
        ];
        setLocations(locationsWithRemote);
      } catch (error) {
        console.error("Erro ao carregar estados:", error);
        // Fallback para lista estática em caso de erro
        setLocations([
          { id: "remote", label: "Remoto" },
          { id: "belem", label: "Belém" },
          { id: "manaus", label: "Manaus" },
          { id: "rio", label: "Rio de Janeiro" },
          { id: "sao-paulo", label: "São Paulo" },
        ]);
      } finally {
        setLocationsLoading(false);
      }
    };

    loadStates();
  }, []);

  // Calcular quantos estados mostrar (4 primeiros + remoto se estiver na lista)
  const getVisibleLocations = () => {
    if (showAllLocations) {
      return locations;
    }

    // Pegar primeiro o "Remoto" e depois os próximos 4 estados
    const remoteOption = locations.find(loc => loc.id === "remote");
    const otherLocations = locations.filter(loc => loc.id !== "remote").slice(0, 4);
    
    return remoteOption ? [remoteOption, ...otherLocations] : otherLocations.slice(0, 5);
  };

  const visibleLocations = getVisibleLocations();
  const hasMoreLocations = locations.length > 5;

  // Atualizar filtros
  const updateFilters = (newFilters: Partial<ProjectFiltersState>) => {
    onFiltersChange({ ...filters, ...newFilters });
  };

  // Gerenciar seleção múltipla para strings
  const toggleStringArrayFilter = (
    array: string[],
    value: string,
    key: keyof ProjectFiltersState
  ) => {
    const newArray = array.includes(value)
      ? array.filter((item) => item !== value)
      : [...array, value];
    
    updateFilters({ [key]: newArray });
  };

  // Gerenciar seleção múltipla para números
  const toggleNumberArrayFilter = (
    array: number[],
    value: number,
    key: keyof ProjectFiltersState
  ) => {
    const newArray = array.includes(value)
      ? array.filter((item) => item !== value)
      : [...array, value];
    
    updateFilters({ [key]: newArray });
  };

  // Debounce para atualizar keywords (300ms delay)
  const debouncedUpdateKeywords = useDebounce((keywords: string) => {
    updateFilters({ ...filters, keywords });
  }, 300);

  // Submeter keywords quando o usuário parar de digitar
  useEffect(() => {
    if (keywordValue !== filters.keywords) {
      debouncedUpdateKeywords(keywordValue);
    }
  }, [keywordValue, filters.keywords, debouncedUpdateKeywords]);

  // Remover keyword específica
  const removeKeyword = (keyword: string) => {
    const keywords = filters.keywords
      .split(" ")
      .filter((k) => k !== keyword)
      .join(" ")
      .trim();
    
    setKeywordValue(keywords);
    updateFilters({ keywords });
  };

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

        {/* Tags das palavras-chaves */}
        {filters.keywords && (
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {filters.keywords.split(" ").filter(Boolean).map((keyword) => (
              <Chip
                key={keyword}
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

        {locationsLoading ? (
          <Box display="flex" justifyContent="center" py={2}>
            <CircularProgress size={24} sx={{ color: "#004AAD" }} />
          </Box>
        ) : (
          <Stack spacing={1}>
            {visibleLocations.map((location) => (
              <FormControlLabel
                key={location.id}
                control={
                  <Checkbox
                    checked={filters.locations.includes(location.id)}
                    onChange={() => toggleStringArrayFilter(filters.locations, location.id, "locations")}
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
            
            <Link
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
            </Link>
          </Stack>
        )}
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

        {loading ? (
          <Box display="flex" justifyContent="center" py={2}>
            <CircularProgress size={24} sx={{ color: "#004AAD" }} />
          </Box>
        ) : (
          <Stack spacing={1}>
            {freelancerTypes.map((type) => (
              <FormControlLabel
                key={type.id}
                control={
                  <Checkbox
                    checked={filters.categories.includes(type.id)}
                    onChange={() => toggleNumberArrayFilter(filters.categories, type.id, "categories")}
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
            
            <Link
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
              Todas as categorias
            </Link>
          </Stack>
        )}
      </Stack>

      {/* Tipo de projeto */}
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
          Tipo de projeto
        </Typography>

        <Stack spacing={1}>
          {PROJECT_TYPES.map((type) => (
            <FormControlLabel
              key={type.id}
              control={
                <Checkbox
                  checked={filters.projectTypes.includes(type.id)}
                  onChange={() => toggleStringArrayFilter(filters.projectTypes, type.id, "projectTypes")}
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
      </Stack>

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
          {EXPERIENCE_LEVELS.map((level) => (
            <FormControlLabel
              key={level.id}
              control={
                <Checkbox
                  checked={filters.experienceLevels.includes(level.id)}
                  onChange={() => toggleStringArrayFilter(filters.experienceLevels, level.id, "experienceLevels")}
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
