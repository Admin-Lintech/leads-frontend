import apiClient from "@/api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "@/hooks/usePagination";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import type { FreelancerType } from "@/models/freelancerType";
import type { Job } from "@/models/job";
import { getStateAbbreviation } from "@/utils/states";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { showToast } from "../toast";

/**
 * Busca a lista paginada de jobs/projetos
 */
export const getJobs = createAsyncThunk(
  "projects/getJobs",
  async (filters: IProjectFilters | undefined): Promise<JobsListResponse> => {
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
  }
);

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

export interface CreateJobRequest {
  title: string;
  description: string;
  budget: number;
  deadline: string;
  freelancer_type_id: number;
  skills: number[];
  files: File[];
  is_digital: boolean;
  contact_email: string;
  contact_phone: string;
  contact_name: string;
}

export interface CreateJobResponse {
  id: number;
  title: string;
  description: string;
  budget: number;
  deadline: string;
  freelancer_type_id: number;
  skills: number[];
  files: File[];
}

export const createJob = createAsyncThunk<CreateJobResponse, CreateJobRequest>(
  "projects/createJob",
  async (jobData, { rejectWithValue, dispatch }) => {
    try {
      console.log("Enviando dados para API:", jobData);
      const response = await apiClient.post<CreateJobResponse>("/user/jobs", jobData);
      dispatch(
        showToast({
          message: "Projeto publicado com sucesso!",
          severity: "success",
        })
      );
      return response.data;
    } catch (error: any) {
      dispatch(
        showToast({
          message: error.message || "Erro ao publicar projeto. Tente novamente.",
          severity: "error",
        })
      );
      console.error("Erro na API createJob:", error);

      // Tratar erros específicos
      if (error.response?.status === 422) {
        // Erro de validação - Laravel retorna detalhes dos campos
        const validationErrors = error.response.data.errors;
        if (validationErrors) {
          // Concatenar todas as mensagens de erro
          const errorMessages = Object.values(validationErrors).flat();
          throw new Error(`Dados inválidos: ${errorMessages.join(", ")}`);
        }
        throw new Error(
          error.response.data.message || "Dados inválidos. Verifique os campos e tente novamente."
        );
      } else if (error.response?.status === 401) {
        throw new Error("Você precisa estar logado para criar um projeto.");
      } else if (error.response?.status >= 500) {
        throw new Error("Erro interno do servidor. Tente novamente mais tarde.");
      } else {
        throw new Error(error.response?.data?.message || "Erro ao criar projeto. Tente novamente.");
      }
    }
  }
);

/**
 * Busca todos os tipos de freelancer disponíveis
 */
export const getFreelancerTypes = createAsyncThunk(
  "projects/getFreelancerTypes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<FreelancerType[]>("/freelancer-types");
      return response.data;
    } catch (error: any) {
      console.error("Erro ao buscar tipos de freelancer:", error);
      return rejectWithValue("Erro ao carregar categorias. Tente novamente.");
    }
  }
);

export const getPublishedProjects = createAsyncThunk(
  "projects/getPublishedProjects",
  async (filters: PaginationFetchProps, { rejectWithValue, dispatch }) => {
    try {
      const response = await dispatch(
        getJobs({
          ...(filters.filters as IProjectFilters),
        })
      ).unwrap();

      return {
        data: response.data,
        total: response.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar projetos publicados:", error);
      return rejectWithValue("Erro ao carregar projetos. Tente novamente.");
    }
  }
);

// Interface para a resposta da API de jobs do usuário (padrão Laravel)
export interface MyJobsResponse {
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

export const getMyJobs = createAsyncThunk(
  "projects/getMyJobs",
  async (params: { page?: number; per_page?: number; sort_by?: string; order_by?: string } = {}, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<MyJobsResponse>("/user/jobs", { params });
      return response.data; // Retorna a resposta completa com paginação
    } catch (error: any) {
      console.error("Erro ao buscar meus projetos:", error);
      return rejectWithValue("Erro ao carregar projetos. Tente novamente.");
    }
  }
);

// Action adaptada para usePagination
export const getMyJobsPaginated = createAsyncThunk(
  "projects/getMyJobsPaginated",
  async (props: PaginationFetchProps, { rejectWithValue, dispatch }) => {
    try {
      const response = await dispatch(
        getMyJobs({
          page: props.page,
          per_page: props.limit,
          sort_by: props.filters?.sort_by || "created_at",
          order_by: props.filters?.order_by || "desc",
        })
      ).unwrap();

      return {
        data: response.data,
        total: response.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar meus projetos paginados:", error);
      return rejectWithValue("Erro ao carregar projetos. Tente novamente.");
    }
  }
);

// Interface para a resposta da API de conexões do usuário (padrão Laravel)
export interface MyConnectionsResponse {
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

// Action para buscar as conexões do usuário
export const getMyConnections = createAsyncThunk(
  "projects/getMyConnections",
  async (params: { page?: number; per_page?: number; sort_by?: string; order_by?: string } = {}, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<MyConnectionsResponse>("/user/connections/my-connections", { params });
      return response.data; // Retorna a resposta completa com paginação
    } catch (error: any) {
      console.error("Erro ao buscar minhas conexões:", error);
      return rejectWithValue("Erro ao carregar conexões. Tente novamente.");
    }
  }
);

// Action adaptada para usePagination
export const getMyConnectionsPaginated = createAsyncThunk(
  "projects/getMyConnectionsPaginated",
  async (props: PaginationFetchProps, { rejectWithValue, dispatch }) => {
    try {
      const response = await dispatch(
        getMyConnections({
          page: props.page,
          per_page: props.limit,
          sort_by: props.filters?.sort_by || "connected_at",
          order_by: props.filters?.order_by || "desc",
        })
      ).unwrap();

      return {
        data: response.data,
        total: response.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar minhas conexões paginadas:", error);
      return rejectWithValue("Erro ao carregar conexões. Tente novamente.");
    }
  }
);

export const getJobById = createAsyncThunk<Job, string>(
  "projects/getJobById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<Job>(`/jobs/${id}`);
      return response.data;
    } catch (error: any) {
      console.error("Erro ao buscar projeto:", error);
      return rejectWithValue("Erro ao carregar projeto. Tente novamente.");
    }
  }
);

export interface DeadlineOption {
  value: string;
  label: string;
}

export const mapFormDataToJobData = (formData: any): CreateJobRequest => {
  // Mapear deadline do frontend para o formato esperado pelo backend
  const deadlineMap: Record<string, string> = {
    asap: "very_quick",
    "15-days": "next_fifteen_days",
    month: "until_next_month",
    flexible: "have_flexibility",
  };

  return {
    title: formData.title || "",
    description: formData.description || "",
    deadline: deadlineMap[formData.deadline] || "have_flexibility",
    is_digital: Boolean(formData.serviceType === "remote"),
    contact_email: formData.email || "",
    contact_phone: formData.phone || "",
    contact_name: formData.fullName || "",
    freelancer_type_id: formData.freelancerTypeId || 1,
    budget: formData.budget || 0, // Budget é obrigatório no backend
    skills: formData.skills || [], // Skills são obrigatórias (min: 2) no backend
    files: formData.files || [], // Files podem ser vazios
  };
};
