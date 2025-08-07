import apiClient from "./api";

export interface ComplaintType {
  id: number;
  name: string;
  description?: string;
}

export interface CreateComplaintData {
  description: string;
  complaint_type: string; // Tipo da denúncia (assedio, bullying, etc.)
  evidence_file?: File | null; // Arquivo de evidência opcional
  target_user_id?: number; // ID do usuário denunciado (opcional)
}

export interface CreateComplaintResponse {
  id: number;
  description: string;
  complaint_type: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Complaint {
  id: number;
  description: string;
  complaint_type: string;
  evidence_file_path?: string;
  status: string;
  user_id: number;
  job_post_id?: number;
  target_user_id?: number;
  created_at: string;
  updated_at: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  job_post?: {
    id: number;
    title: string;
  };
  target_user?: {
    id: number;
    name: string;
    email: string;
  };
}

/**
 * Envia uma nova denúncia para um job/projeto específico
 */
export const createComplaint = async (
  jobPostId: string | number,
  complaintData: CreateComplaintData
): Promise<CreateComplaintResponse> => {
  try {
    console.log("Enviando denúncia para API:", { jobPostId, complaintData });
    
    // Se há arquivo de evidência, usar FormData
    if (complaintData.evidence_file) {
      const formData = new FormData();
      formData.append('description', complaintData.description);
      formData.append('complaint_type', complaintData.complaint_type);
      formData.append('evidence_file', complaintData.evidence_file);
      
      if (complaintData.target_user_id) {
        formData.append('target_user_id', complaintData.target_user_id.toString());
      }

      const response = await apiClient.post<CreateComplaintResponse>(
        `/compilants/${jobPostId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } else {
      // Sem arquivo, usar JSON
      const payload = {
        description: complaintData.description,
        complaint_type: complaintData.complaint_type,
        target_user_id: complaintData.target_user_id,
      };

      const response = await apiClient.post<CreateComplaintResponse>(
        `/compilants/${jobPostId}`,
        payload
      );
      return response.data;
    }
  } catch (error: any) {
    console.error("Erro na API createComplaint:", error);
    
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
      throw new Error("Você precisa estar logado para fazer uma denúncia.");
    } else if (error.response?.status === 403) {
      throw new Error("Você não tem permissão para fazer esta denúncia.");
    } else if (error.response?.status === 404) {
      throw new Error("Projeto não encontrado.");
    } else if (error.response?.status >= 500) {
      throw new Error("Erro interno do servidor. Tente novamente mais tarde.");
    } else {
      throw new Error(error.response?.data?.message || "Erro ao enviar denúncia. Tente novamente.");
    }
  }
};

/**
 * Busca todas as denúncias feitas pelo usuário logado
 */
export const getUserComplaints = async (userId: string | number): Promise<Complaint[]> => {
  try {
    console.log(`Buscando denúncias do usuário: ${userId}`);
    
    const response = await apiClient.get<Complaint[]>(`/compilants/${userId}`);
    return response.data;
  } catch (error: any) {
    console.error(`Erro ao buscar denúncias do usuário ${userId}:`, error);
    
    // Tratar erros específicos
    if (error.response?.status === 401) {
      throw new Error("Você precisa estar logado para ver suas denúncias.");
    } else if (error.response?.status === 403) {
      throw new Error("Você não tem permissão para ver estas denúncias.");
    } else if (error.response?.status === 404) {
      throw new Error("Usuário não encontrado.");
    } else if (error.response?.status >= 500) {
      throw new Error("Erro interno do servidor. Tente novamente mais tarde.");
    } else {
      throw new Error(error.response?.data?.message || "Erro ao carregar denúncias. Tente novamente.");
    }
  }
};

/**
 * Função utilitária para mapear dados do formulário do modal para o formato da API
 */
export const mapReportModalDataToComplaintData = (formData: any): CreateComplaintData => {
  return {
    description: formData.description || "",
    complaint_type: formData.reportType || "",
    evidence_file: formData.evidenceFile || null,
    target_user_id: formData.targetUserId || undefined,
  };
};

/**
 * Lista dos tipos de denúncia disponíveis
 */
export const getComplaintTypes = (): ComplaintType[] => {
  return [
    { id: 1, name: "assedio", description: "Assédio" },
    { id: 2, name: "bullying", description: "Bullying" },
    { id: 3, name: "conteudo_inadequado", description: "Conteúdo inadequado" },
    { id: 4, name: "spam", description: "Spam" },
    { id: 5, name: "fraude", description: "Fraude" },
    { id: 6, name: "outros", description: "Outros" },
  ];
};