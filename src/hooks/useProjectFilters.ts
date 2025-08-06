import { useState, useCallback } from "react";
import type { ProjectFiltersState } from "@/components/projects/ProjectFilters";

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
  };
};
