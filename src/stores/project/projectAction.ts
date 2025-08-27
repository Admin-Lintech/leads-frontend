import apiClient from "@/api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "@/hooks/usePagination";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import type { FreelancerType } from "@/models/freelancerType";
import type { Job } from "@/models/job";
import { getStateAbbreviation } from "@/utils/states";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { showToast } from "../toast";
import type { PaginationResponse } from "@/interfaces/shared/response-types";
import { Experience } from "@/interfaces/user/projects/types";
import type { Skill } from "@/models/skill";


/**
 * Busca a lista paginada de jobs/projetos
 */
export const getJobs = createAsyncThunk(
  "projects/getJobs",
  async (props: PaginationFetchProps): Promise<PaginationResponse<Job>> => {
    const params: Partial<JobsListParams> = {};
    const filters = props.filters as IProjectFilters | undefined;

    // Palavras-chave -> title
    if (filters && filters?.keywords?.trim()) {
      params.title = filters.keywords.trim();
    }

    // Categorias -> freelancer_type_id (pega o primeiro selecionado)
    if (filters && filters.categories?.length > 0) {
      params.freelancer_type_id = filters!.categories[0];
    }

    // Ordenação
    /* if (filters?.sortBy) params.sort_by = filters.sortBy;
    else params.sort_by = "created_at";
    if (filters?.orderBy) params.order_by = filters.orderBy;
    else params.order_by = "desc"; */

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

    // Nível de experiência
    if (filters && filters.experienceLevels && filters.experienceLevels.length > 0) {
      // Se não for "all" (todos), usar o primeiro selecionado
      const firstLevel = filters.experienceLevels[0];
      if (firstLevel !== "all") {
        params.experiencie = firstLevel;
      }
    }

    const per_page = props.limit || 10;
    const page = props.page || 1;

    const response = await apiClient.get<PaginationResponse<Job>>(`/jobs`, {
      params: {
        ...params,
        per_page,
        page,
      },
    });

    return response.data;
  }
);

/**
 * Busca oportunidades baseadas nas habilidades e estado do usuário
 */
export const getUserOpportunities = createAsyncThunk(
  "projects/getUserOpportunities",
  async (user: { skills?: Skill[]; state?: string | null }, { rejectWithValue }) => {
    try {
      console.log('getUserOpportunities chamado com:', user);
      const params: Partial<JobsListParams> = {};

      // Se o usuário tem habilidades, usar elas
      if (user.skills && user.skills.length > 0) {
        params.skills = user.skills.map(skill => skill.id);
      }
      // Se não tem skills, não filtrar por skills (mostrar qualquer skill)

      // Se o usuário tem estado, buscar oportunidades do estado dele (tanto remoto quanto local)
      // acredito que esses filtros deveriam estar no back ao verificar os paremetros recebidos.
      if (user.state) {
        // Como a API pode não suportar múltiplos filtros simultâneos,
        // vamos buscar oportunidades do estado (sem filtrar por remoto/local)
        // ou poderíamos fazer duas chamadas, mas por enquanto vamos buscar todas do estado
        params.state = user.state;
      } else {
        // Se não tem estado, buscar apenas remoto
        params.is_digital = true;
      }

      // Ordenar por mais recente
      params.order_by = "desc";

      const response = await apiClient.get<PaginationResponse<Job>>(`/jobs/oportunities`, {
        params: {
          ...params,
          per_page: 10, // Limitar a 10 oportunidades
          page: 1,
        },
      });

      return response.data as PaginationResponse<Job>;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Erro ao buscar oportunidades");
    }
  }
);

export interface JobsListParams {
  per_page?: number;
  page?: number;
  order_by?: "asc" | "desc";
  //sort_by?: "created_at" | "title" | "budget" | "deadline" | "distance";
  // Filtros de busca
  state?: string;
  freelancer_type_id?: number;
  skills?: number[];
  is_digital?: boolean;
  title?: string;
  experiencie?: string;
}

export interface CreateJobRequest {
  title: string;
  description: string;
  budget: number;
  deadline: string;
  freelancer_type_id: number;
  skills: number[];
  files: File[];
  experiencie: Experience;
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
  experiencie: Experience;
}

export const createJob = createAsyncThunk<CreateJobResponse, CreateJobRequest>(
  "projects/createJob",
  async (jobData, { dispatch }) => {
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
      const response = await dispatch(getJobs(filters)).unwrap();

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

export interface MyJobsResponse extends PaginationResponse<Job> {}

export const getMyJobs = createAsyncThunk(
  "projects/getMyJobs",
  async (
    params: { page?: number; per_page?: number; sort_by?: string; order_by?: string } = {},
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.get<MyJobsResponse>("/user/jobs", { params });
      return response.data; // Retorna a resposta completa com paginação
    } catch (error: any) {
      console.error("Erro ao buscar meus projetos:", error);
      return rejectWithValue("Erro ao carregar projetos. Tente novamente.");
    }
  }
);

export const getMyJobsPaginated = createAsyncThunk(
  "projects/getMyJobsPaginated",
  async (props: PaginationFetchProps, { rejectWithValue }) => {
    try {
      const params = {
        page: props.page,
        per_page: props.limit,
        sort_by: props.filters?.sort_by || "created_at",
        order_by: props.filters?.order_by || "desc",
      };

      const response = await apiClient.get<MyJobsResponse>("/user/jobs", { params });

      return {
        data: response.data.data,
        total: response.data.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar meus projetos paginados:", error);
      return rejectWithValue("Erro ao carregar projetos. Tente novamente.");
    }
  }
);

export interface MyConnectionsResponse extends PaginationResponse<Job> {}

export const getMyConnectionsPaginated = createAsyncThunk(
  "projects/getMyConnectionsPaginated",
  async (props: PaginationFetchProps, { rejectWithValue }) => {
    try {
      const params = {
        page: props.page,
        per_page: props.limit,
        sort_by: props.filters?.sort_by || "connected_at",
        order_by: props.filters?.order_by || "desc",
      };

      const response = await apiClient.get<MyConnectionsResponse>(
        "/user/connections/my-connections",
        { params }
      );

      return {
        data: response.data.data,
        total: response.data.total,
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
    experiencie: formData.experiencie || Experience.ALL, // Experiência é obrigatória no backend
    files: formData.files || [], // Files são opcionais
  };
};
