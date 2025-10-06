import apiClient from "@/api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "@/hooks/usePagination";
import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import type { FreelancerType } from "@/models/freelancerType";
import type { Job } from "@/models/job";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { showToast, ToastSeverity } from "../toast";
import type { PaginationResponse } from "@/interfaces/shared/response-types";
import { Experience } from "@/interfaces/user/projects/types";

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
        const stateAbbreviations: string[] = [];
        for (const locationId of otherLocations) {
          const stateAbbr = locationId.toUpperCase();
          if (stateAbbr.length === 2) {
            stateAbbreviations.push(stateAbbr);
          }
        }
        if (stateAbbreviations.length > 0) {
          params.state = stateAbbreviations.join(',');
        }
      } else if (hasRemote && otherLocations.length > 0) {
        // Remoto + estados específicos
        params.is_digital = true;
        const stateAbbreviations: string[] = [];
        for (const locationId of otherLocations) {
          const stateAbbr = locationId.toUpperCase();
          if (stateAbbr.length === 2) {
            stateAbbreviations.push(stateAbbr);
          }
        }
        if (stateAbbreviations.length > 0) {
          params.state = stateAbbreviations.join(',');
        }
      }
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
  is_enterprise: boolean;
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
      
      const formData = new FormData();
      
      if (jobData.files && jobData.files.length > 0) {
        jobData.files.forEach((file) => {
          formData.append('files[]', file);
        });
      }
      
      if (jobData.skills && jobData.skills.length > 0) {
        jobData.skills.forEach((skillId) => {
          formData.append('skills[]', skillId.toString());
        });
      }
      
      formData.append('title', jobData.title);
      formData.append('description', jobData.description);
      formData.append('budget', jobData.budget.toString());
      formData.append('deadline', jobData.deadline);
      formData.append('freelancer_type_id', jobData.freelancer_type_id.toString());
      formData.append('experiencie', jobData.experiencie);
      formData.append('is_digital', jobData.is_digital ? '1' : '0');
      formData.append('is_enterprise', jobData.is_enterprise ? '1' : '0');
      formData.append('contact_email', jobData.contact_email);
      formData.append('contact_phone', jobData.contact_phone);
      formData.append('contact_name', jobData.contact_name);
      
      const response = await apiClient.post<CreateJobResponse>("/users/jobs", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      dispatch(
        showToast({
          message: "Projeto publicado com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
      return response.data;
    } catch (error: any) {
      dispatch(
        showToast({
          message: error.message || "Erro ao publicar projeto. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );
      console.error("Erro na API createJob:", error);

      if (error.response?.status === 422) {
        const validationErrors = error.response.data.errors;
        if (validationErrors) {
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
      const response = await apiClient.get<MyJobsResponse>("/users/jobs", { params });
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

      const response = await apiClient.get<MyJobsResponse>("/users/jobs", { params });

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
        "/users/connections/my-connections",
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
    is_enterprise: Boolean(formData.targetType === "enterprise"),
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

/**
 * Interface para resposta da conexão
 */
export interface ConnectToJobResponse {
  message: string;
  remaining_credits: number;
}

/**
 * Conectar um freelancer a um projeto
 */
export const connectToJob = createAsyncThunk<ConnectToJobResponse, number>(
  "projects/connectToJob",
  async (jobPostId, { rejectWithValue, dispatch }) => {
    try {
      const response = await apiClient.post<ConnectToJobResponse>("/users/connections/connect", {
        job_post_id: jobPostId,
      });

      // Mostrar notificação de sucesso
      dispatch(showToast({
        message: response.data.message,
        severity: ToastSeverity.Success
      }));

      return response.data;
    } catch (error: any) {
      console.error("Erro ao conectar ao projeto:", error);
      
      const errorMessage = error?.response?.data?.message || "Erro ao conectar ao projeto. Tente novamente.";
      
      // Mostrar notificação de erro
      dispatch(showToast({
        message: errorMessage,
        severity: ToastSeverity.Error
      }));

      return rejectWithValue(errorMessage);
    }
  }
);
