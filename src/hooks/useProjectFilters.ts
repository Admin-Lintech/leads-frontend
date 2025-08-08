import { useState, useCallback } from "react";
import type { ProjectFiltersState } from "@/components/projects/ProjectFilters";
import type { JobsListParams } from "@/api/jobsApi";
import { getStateAbbreviation } from "@/api/statesApi";

// Hook personalizado para gerenciar filtros de projetos
export const useProjectFilters = () => {
  const [filters, setFilters] = useState<ProjectFiltersState>({
    keywords: "",
    locations: [],
    categories: [],
    projectTypes: [],
    experienceLevels: [],
  });

  
  const updateFilters = useCallback((newFilters: ProjectFiltersState) => {
    setFilters(newFilters);
  }, []);

  // Função para resetar filtros
  const resetFilters = useCallback(() => {
    setFilters({
      keywords: "",
      locations: [],
      categories: [],
      projectTypes: [],
      experienceLevels: [],
    });
  }, []);

  // Função para verificar se há filtros ativos
  const hasActiveFilters = useCallback(() => {
    return (
      filters.keywords.trim() !== "" ||
      filters.locations.length > 0 ||
      filters.categories.length > 0 ||
      filters.projectTypes.length > 0 ||
      filters.experienceLevels.length > 0
    );
  }, [filters]);

  // Função para converter filtros do frontend para parâmetros da API
  const filtersToApiParams = useCallback((): Partial<JobsListParams> => {
    const params: Partial<JobsListParams> = {};

    // Palavras-chave -> title
    if (filters.keywords.trim()) {
      params.title = filters.keywords.trim();
    }

    // Categorias -> freelancer_type_id (pega o primeiro selecionado)
    if (filters.categories.length > 0) {
      params.freelancer_type_id = filters.categories[0];
    }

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
  }, [filters]);

  const applyFilters = useCallback((projects: any[]) => {
    return projects.filter((project) => {
      // Filtro por palavras-chave (busca no título e descrição)
      if (filters.keywords.trim()) {
        const keywords = filters.keywords.toLowerCase().split(" ").filter(Boolean);
        const searchText = `${project.title} ${project.description}`.toLowerCase();
        
        const matchesKeywords = keywords.some(keyword => 
          searchText.includes(keyword)
        );
        
        if (!matchesKeywords) return false;
      }

      if (filters.categories.length > 0) {
        if (!filters.categories.includes(project.freelancer_type_id)) {
          return false;
        }
      }

      if (filters.locations.length > 0) {
        const hasRemote = filters.locations.includes("remote");
        const hasOtherLocations = filters.locations.some(loc => loc !== "remote");
        
        // Se selecionou "Remoto" e o projeto é digital
        if (hasRemote && project.is_digital) {
          return true;
        }
        
        // Se selecionou outras localizações e o projeto não é digital
        if (hasOtherLocations && !project.is_digital) {
          return true;
        }
        
        // Se não marcou nenhuma das condições acima, não mostra o projeto
        if (!hasRemote && !hasOtherLocations) {
          return false;
        }
        
        // Se marcou só remoto mas projeto não é digital, ou vice-versa
        if (hasRemote && !hasOtherLocations && !project.is_digital) {
          return false;
        }
        
        if (!hasRemote && hasOtherLocations && project.is_digital) {
          return false;
        }
      }

      // TODO: Implementar filtros de tipo de projeto e nível de experiência

      return true;
    });
  }, [filters]);

  return {
    filters,
    updateFilters,
    resetFilters,
    hasActiveFilters,
    applyFilters,
    filtersToApiParams,
  };
};
