import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { JobsListParams } from "@/api/jobsApi";
import { getStateAbbreviation } from "@/api/statesApi";

// Estado dos filtros de projetos
export interface ProjectFiltersState {
  keywords: string;
  locations: string[];
  categories: number[];
  projectTypes: string[];
  experienceLevels: string[];
  sortBy: "created_at" | "title" | "budget";
  orderBy: "asc" | "desc";
}

const initialState: ProjectFiltersState = {
  keywords: "",
  locations: [],
  categories: [],
  projectTypes: [],
  experienceLevels: [],
  sortBy: "created_at",
  orderBy: "desc",
};

const projectFiltersSlice = createSlice({
  name: "projectFilters",
  initialState,
  reducers: {
    // Atualizar todos os filtros
    setFilters: (state, action: PayloadAction<Partial<ProjectFiltersState>>) => {
      return { ...state, ...action.payload };
    },
    
    // Filtros específicos
    setKeywords: (state, action: PayloadAction<string>) => {
      state.keywords = action.payload;
    },
    
    setLocations: (state, action: PayloadAction<string[]>) => {
      state.locations = action.payload;
    },
    
    setCategories: (state, action: PayloadAction<number[]>) => {
      state.categories = action.payload;
    },
    
    setProjectTypes: (state, action: PayloadAction<string[]>) => {
      state.projectTypes = action.payload;
    },
    
    setExperienceLevels: (state, action: PayloadAction<string[]>) => {
      state.experienceLevels = action.payload;
    },
    
    // Ordenação
    setSortBy: (state, action: PayloadAction<"created_at" | "title" | "budget">) => {
      state.sortBy = action.payload;
    },
    
    setOrderBy: (state, action: PayloadAction<"asc" | "desc">) => {
      state.orderBy = action.payload;
    },
    
    setSorting: (
      state,
      action: PayloadAction<{
        sortBy: "created_at" | "title" | "budget";
        orderBy: "asc" | "desc";
      }>
    ) => {
      state.sortBy = action.payload.sortBy;
      state.orderBy = action.payload.orderBy;
    },
    
    // Reset dos filtros
    resetFilters: (state) => {
      state.keywords = "";
      state.locations = [];
      state.categories = [];
      state.projectTypes = [];
      state.experienceLevels = [];
    },
  },
});

// Selector para verificar se há filtros ativos
export const selectHasActiveFilters = (state: { projectFilters: ProjectFiltersState }) => {
  const filters = state.projectFilters;
  return (
    filters.keywords.trim() !== "" ||
    filters.locations.length > 0 ||
    filters.categories.length > 0 ||
    filters.projectTypes.length > 0 ||
    filters.experienceLevels.length > 0
  );
};

// Selector para converter filtros em parâmetros da API
export const selectFiltersAsApiParams = (state: { projectFilters: ProjectFiltersState }): Partial<JobsListParams> => {
  const filters = state.projectFilters;
  const params: Partial<JobsListParams> = {};

  // Palavras-chave -> title
  if (filters.keywords.trim()) {
    params.title = filters.keywords.trim();
  }

  // Categorias -> freelancer_type_id (pega o primeiro selecionado)
  if (filters.categories.length > 0) {
    params.freelancer_type_id = filters.categories[0];
  }

  // Ordenação
  params.sort_by = filters.sortBy;
  params.order_by = filters.orderBy;

  // Localização -> is_digital e state
  if (filters.locations.length > 0) {
    const hasRemote = filters.locations.includes("remote");
    const otherLocations = filters.locations.filter(loc => loc !== "remote");

    if (hasRemote && otherLocations.length === 0) {
      // Apenas remoto
      params.is_digital = true;
    } else if (!hasRemote && otherLocations.length > 0) {
      // Apenas presencial
      params.is_digital = false;
      // Usar a nova função de mapeamento de estados
      for (const locationId of otherLocations) {
        // Converter ID para nome de estado e então para sigla
        const stateName = locationId.charAt(0).toUpperCase() + locationId.slice(1);
        const stateAbbr = getStateAbbreviation(stateName);
        if (stateAbbr) {
          params.state = stateAbbr;
          break; // Usar apenas o primeiro estado encontrado
        }
      }
    }
    // Se tem ambos remoto e presencial, não filtrar por is_digital
  }

  return params;
};

export const {
  setFilters,
  setKeywords,
  setLocations,
  setCategories,
  setProjectTypes,
  setExperienceLevels,
  setSortBy,
  setOrderBy,
  setSorting,
  resetFilters,
} = projectFiltersSlice.actions;

export default projectFiltersSlice.reducer;
