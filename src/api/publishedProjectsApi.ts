import apiClient from "@/api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "@/hooks/usePagination";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import type { Job } from "@/models/job";
import { getStateAbbreviation } from "@/utils/states";

// Interface para a resposta paginada da listagem de jobs
export interface JobsListResponse {
  current_page: number;
  data: Job[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

// Parâmetros para busca de jobs
export interface JobsListParams {
  per_page?: number;
  page?: number;
  order_by?: "asc" | "desc";
  sort_by?: "created_at" | "title" | "budget" | "deadline";
  // Filtros de busca
  state?: string;
  freelancer_type_id?: number;
  skills?: number[];
  is_digital?: boolean;
  title?: string;
}

/**
 * Busca a lista paginada de jobs/projetos
 */
export const getJobs = async (filters: IProjectFilters | undefined): Promise<JobsListResponse> => {
  const params: Partial<JobsListParams> = {};

  // Palavras-chave -> title
  if (filters && filters?.keywords?.trim()) {
    params.title = filters.keywords.trim();
  }

  // Categorias -> freelancer_type_id (pega o primeiro selecionado)
  if (filters && filters.categories?.length > 0) {
    params.freelancer_type_id = filters!.categories[0];
  }

  // Ordenação
  if (filters?.sortBy) params.sort_by = filters.sortBy;
  else params.sort_by = "created_at";
  if (filters?.orderBy) params.order_by = filters.orderBy;
  else params.order_by = "desc";

  // Localização -> is_digital e state
  if (filters && filters.locations && filters.locations.length > 0) {
    const hasRemote = filters!.locations.includes("remote");
    const otherLocations = filters!.locations.filter((loc) => loc !== "remote");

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

  const per_page = 10;
  const page = 1;

  const response = await apiClient.get<JobsListResponse>(`/jobs`, {
    params: {
      ...params,
      per_page,
      page,
    },
  });

  return response.data as JobsListResponse;
};

export const getPublishedProjects = async (filters: PaginationFetchProps): Promise<PaginationFetchResponse> => {
  try {
    const response = await getJobs({
      ...(filters.filters as IProjectFilters),
    });

    return {
      data: response.data,
      total: response.total,
    } as PaginationFetchResponse;
  } catch (error: any) {
    console.error("Erro ao buscar projetos publicados:", error);
    throw new Error("Erro ao carregar projetos. Tente novamente.");
  }
};
