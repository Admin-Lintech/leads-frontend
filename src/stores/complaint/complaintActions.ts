import { createAsyncThunk } from "@reduxjs/toolkit";
import type { 
  CreateComplaintRequest, 
  CreateComplaintResponse, 
  ComplaintType 
} from "./complaintInterfaces";
import apiClient from "../../api/api";
import type { Complaint } from "@/models/complaint";

/**
 * Action para criar uma nova denúncia
 */
export const createComplaint = createAsyncThunk(
  "complaint/create",
  async ({ jobPostId, complaintData }: CreateComplaintRequest, { rejectWithValue }) => {
    try {
      console.log("Enviando denúncia para API:", { jobPostId, complaintData });
      
      // Se há arquivo de evidência, usar FormData
      if (complaintData.evidence_file) {
        const formData = new FormData();
        formData.append('description', complaintData.description);
        formData.append('type', complaintData.type);
        formData.append('evidence_file', complaintData.evidence_file);
        
        if (complaintData.target_user_id) {
          formData.append('target_user_id', complaintData.target_user_id.toString());
        }

        const response = await apiClient.post<CreateComplaintResponse>(
          `/complaints/${jobPostId}`,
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
          type: complaintData.type,
          target_user_id: complaintData.target_user_id,
        };

        const response = await apiClient.post<CreateComplaintResponse>(
          `/complaints/${jobPostId}`,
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
          // Concatenar todas as mensagens de erro de forma segura
          const errorMessages: string[] = [];
          Object.values(validationErrors).forEach((errors: any) => {
            if (Array.isArray(errors)) {
              errorMessages.push(...errors);
            } else if (typeof errors === 'string') {
              errorMessages.push(errors);
            }
          });
          return rejectWithValue(`Dados inválidos: ${errorMessages.join(", ")}`);
        }
        return rejectWithValue(
          error.response.data.message || "Dados inválidos. Verifique os campos e tente novamente."
        );
      } else if (error.response?.status === 401) {
        return rejectWithValue("Você precisa estar logado para fazer uma denúncia.");
      } else if (error.response?.status === 403) {
        return rejectWithValue("Você não tem permissão para fazer esta denúncia.");
      } else if (error.response?.status === 404) {
        return rejectWithValue("Projeto não encontrado.");
      } else if (error.response?.status >= 500) {
        return rejectWithValue("Erro interno do servidor. Tente novamente mais tarde.");
      } else {
        return rejectWithValue(error.response?.data?.message || "Erro ao enviar denúncia. Tente novamente.");
      }
    }
  }
);

/**
 * Action para buscar todas as denúncias feitas pelo usuário logado
 */
export const getUserComplaints = createAsyncThunk(
  "complaint/getUserComplaints",
  async (userId: string | number, { rejectWithValue }) => {
    try {
      console.log(`Buscando denúncias do usuário: ${userId}`);
      
      const response = await apiClient.get<Complaint[]>(`/complaints/${userId}`);
      return response.data;
    } catch (error: any) {
      console.error(`Erro ao buscar denúncias do usuário ${userId}:`, error);
      
      // Tratar erros específicos
      if (error.response?.status === 401) {
        return rejectWithValue("Você precisa estar logado para ver suas denúncias.");
      } else if (error.response?.status === 403) {
        return rejectWithValue("Você não tem permissão para ver estas denúncias.");
      } else if (error.response?.status === 404) {
        return rejectWithValue("Usuário não encontrado.");
      } else if (error.response?.status >= 500) {
        return rejectWithValue("Erro interno do servidor. Tente novamente mais tarde.");
      } else {
        return rejectWithValue(error.response?.data?.message || "Erro ao carregar denúncias. Tente novamente.");
      }
    }
  }
);

/**
 * Action para obter os tipos de denúncia disponíveis
 * Como é uma lista estática, não precisa de API call por enquanto
 */
export const getComplaintTypes = createAsyncThunk(
  "complaint/getComplaintTypes",
  async (_, { rejectWithValue }) => {
    try {
      // Por enquanto retornamos dados estáticos
      // No futuro pode ser uma chamada de API
      const complaintTypes: ComplaintType[] = [
        { id: 1, name: "assedio", description: "Assédio" },
        { id: 2, name: "bullying", description: "Bullying" },
        { id: 3, name: "conteudo_inadequado", description: "Conteúdo inadequado" },
        { id: 4, name: "spam", description: "Spam" },
        { id: 5, name: "fraude", description: "Fraude" },
        { id: 6, name: "outros", description: "Outros" },
      ];
      
      return complaintTypes;
    } catch (error: any) {
      return rejectWithValue("Erro ao carregar tipos de denúncia.");
    }
  }
);
