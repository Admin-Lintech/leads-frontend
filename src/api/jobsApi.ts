import type { IProjectFilters } from "@/interfaces/user/projects/filters";
import apiClient from "./api";
import { getStateAbbreviation } from "@/utils/states";

// Tipos baseados nas validações do backend
export type DeadlineOption =
  | "very_quick"
  | "next_fifteen_days"
  | "until_next_month"
  | "have_flexibility";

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
 * Busca um job específico pelo ID
 */
export const getJobById = async (id: string | number): Promise<Job> => {};
