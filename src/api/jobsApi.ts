import apiClient from "./api";

export interface FreelancerType {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  skills: Skill[];
}

export interface Skill {
  id: number;
  name: string;
  slug: string;
  freelancer_type_id: number;
  created_at: string;
  updated_at: string;
}

// Tipos baseados nas validações do backend
export type DeadlineOption = "very_quick" | "next_fifteen_days" | "until_next_month" | "have_flexibility";

export interface CreateJobData {
  title: string; 
  description: string; 
  deadline: DeadlineOption; 
  is_digital: boolean; 
  contact_email: string; 
  contact_phone: string; 
  contact_name: string; 
  freelancer_type_id: number; 
  budget: number; 
  skills: number[]; 
}

export interface CreateJobResponse {
  id: number;
  title: string;
  description: string;
  status: string;
  created_at: string;
  updated_at: string;
}

// Interface para o job retornado nas listagens e detalhes
export interface Job {
  id: number;
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  deadline: string; // Formato de data do backend, ex: "1990-10-12"
  is_digital: boolean;
  contact_email: string;
  contact_phone: string;
  user_id: number;
  contact_name: string;
  budget: string; // Valor monetário como string, ex: "1366.00"
  freelancer_type_id: number;
  freelancer_type: FreelancerType;
  selected_skills: Skill[];
}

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
 * Busca todos os tipos de freelancer disponíveis
 */
export const getFreelancerTypes = async (): Promise<FreelancerType[]> => {
  try {
    const response = await apiClient.get<FreelancerType[]>("/freelancer-types");
    return response.data;
  } catch (error: any) {
    console.error("Erro ao buscar tipos de freelancer:", error);
    throw new Error("Erro ao carregar categorias. Tente novamente.");
  }
};

/**
 * Cria um novo job/projeto no backend
 */
export const createJob = async (jobData: CreateJobData): Promise<CreateJobResponse> => {
  try {
    console.log("Enviando dados para API:", jobData);
    const response = await apiClient.post<CreateJobResponse>("/user/jobs", jobData);
    return response.data;
  } catch (error: any) {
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
};

/**
 * Função utilitária para mapear dados do formulário para o formato esperado pelo backend
 */
export const mapFormDataToJobData = (formData: any): CreateJobData => {
  // Mapear deadline do frontend para o formato esperado pelo backend
  const deadlineMap: Record<string, DeadlineOption> = {
    asap: "very_quick",
    "15-days": "next_fifteen_days", 
    month: "until_next_month",
    flexible: "have_flexibility",
  };

  return {
    title: formData.title || "",
    description: formData.description || "",
    deadline: (deadlineMap[formData.deadline] as DeadlineOption) || "have_flexibility",
    is_digital: Boolean(formData.serviceType === "remote"),
    contact_email: formData.email || "",
    contact_phone: formData.phone || "",
    contact_name: formData.fullName || "",
    freelancer_type_id: formData.freelancerTypeId || 1,
    budget: formData.budget || 0, // Budget é obrigatório no backend
    skills: formData.skills || [], // Skills são obrigatórias (min: 2) no backend
  };
};

/**
 * Busca a lista paginada de jobs/projetos
 */
export const getJobs = async (params: JobsListParams = {}): Promise<JobsListResponse> => {
  try {
    const {
      per_page = 10,
      page = 1,
      order_by = "desc",
      sort_by = "created_at",
      state,
      freelancer_type_id,
      skills,
      is_digital,
      title,
    } = params;

    const queryParams = new URLSearchParams({
      per_page: per_page.toString(),
      page: page.toString(),
      order_by,
      sort_by,
    });

    // Adicionar parâmetros de filtro apenas se fornecidos
    if (state) {
      queryParams.append('state', state);
    }

    if (freelancer_type_id) {
      queryParams.append('freelancer_type_id', freelancer_type_id.toString());
    }

    if (skills && skills.length > 0) {
      skills.forEach(skill => {
        queryParams.append('skills[]', skill.toString());
      });
    }

    if (is_digital !== undefined) {
      queryParams.append('is_digital', is_digital.toString());
    }

    if (title && title.trim()) {
      queryParams.append('title', title.trim());
    }

    console.log("Buscando jobs com parâmetros:", queryParams.toString());
    
    const response = await apiClient.get<JobsListResponse>(`/jobs?${queryParams.toString()}`);
    return response.data;
  } catch (error: any) {
    console.error("Erro ao buscar jobs:", error);
    
    // Tratar erros específicos
    if (error.response?.status === 401) {
      throw new Error("Você precisa estar logado para ver os projetos.");
    } else if (error.response?.status >= 500) {
      throw new Error("Erro interno do servidor. Tente novamente mais tarde.");
    } else {
      throw new Error(error.response?.data?.message || "Erro ao carregar projetos. Tente novamente.");
    }
  }
};

/**
 * Busca um job específico pelo ID
 */
export const getJobById = async (id: string | number): Promise<Job> => {
  try {
    console.log(`Buscando job com ID: ${id}`);
    
    const response = await apiClient.get<Job>(`/jobs/${id}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erro ao buscar job ${id}:`, error);
    
    // Tratar erros específicos
    if (error.response?.status === 404) {
      throw new Error("Projeto não encontrado.");
    } else if (error.response?.status === 401) {
      throw new Error("Você precisa estar logado para ver este projeto.");
    } else if (error.response?.status >= 500) {
      throw new Error("Erro interno do servidor. Tente novamente mais tarde.");
    } else {
      throw new Error(error.response?.data?.message || "Erro ao carregar projeto. Tente novamente.");
    }
  }
};
