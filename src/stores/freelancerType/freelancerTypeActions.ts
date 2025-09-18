import { type AppDispatch } from "../index";
import { 
  setLoading, 
  setError, 
  setFreelancerTypes, 
  addFreelancerType, 
  updateFreelancerType, 
  removeFreelancerType 
} from "./freelancerTypeSlice";
import type { 
  CreateFreelancerTypeData, 
  UpdateFreelancerTypeData, 
  FreelancerTypePaginatedResponse,
  CreateSkillData,
  UpdateSkillData,
  Skill
} from "./types";
import { showToast, ToastSeverity } from "../toast";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const fetchFreelancerTypes = () => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Erro ao carregar tipos de freelancer");
      }

      const data = await response.json();
      
      // Como não temos paginação no backend para este endpoint, criamos uma estrutura de paginação manual
      const paginatedResponse: FreelancerTypePaginatedResponse = {
        data: data || [],
        current_page: 1,
        last_page: 1,
        per_page: data?.length || 0,
        total: data?.length || 0,
      };
      
      dispatch(setFreelancerTypes(paginatedResponse));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
    }
  };
};

export const createFreelancerType = (data: CreateFreelancerTypeData) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao criar tipo de freelancer");
      }

      const result = await response.json();
      dispatch(addFreelancerType(result.data));
      dispatch(setLoading(false));
      dispatch(showToast({ message: "Tipo de freelancer criado com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const updateFreelancerTypeAction = (data: UpdateFreelancerTypeData) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types/${data.id}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          name: data.name,
          skills: data.skills || []
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao atualizar tipo de freelancer");
      }

      const result = await response.json();
      dispatch(updateFreelancerType(result.data));
      dispatch(setLoading(false));
      dispatch(showToast({ message: "Tipo de freelancer atualizado com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const deleteFreelancerType = (id: number) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao excluir tipo de freelancer");
      }

      dispatch(removeFreelancerType(id));
      dispatch(setLoading(false));
      dispatch(showToast({ message: "Tipo de freelancer excluído com sucesso!", severity: ToastSeverity.Success }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

// Actions para gerenciar skills
export const fetchSkillsForFreelancerType = (freelancerTypeId: number) => {
  return async (dispatch: AppDispatch) => {
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types/${freelancerTypeId}/skills`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Erro ao carregar skills");
      }

      const skills: Skill[] = await response.json();
      return skills;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const createSkillForFreelancerType = (freelancerTypeId: number, data: CreateSkillData) => {
  return async (dispatch: AppDispatch) => {
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types/${freelancerTypeId}/skills`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao criar skill");
      }

      const result = await response.json();
      dispatch(showToast({ message: "Skill criada com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const updateSkillForFreelancerType = (freelancerTypeId: number, data: UpdateSkillData) => {
  return async (dispatch: AppDispatch) => {
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types/${freelancerTypeId}/skills/${data.id}`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: data.name }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao atualizar skill");
      }

      const result = await response.json();
      dispatch(showToast({ message: "Skill atualizada com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const deleteSkillForFreelancerType = (freelancerTypeId: number, skillId: number) => {
  return async (dispatch: AppDispatch) => {
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/freelancer-types/${freelancerTypeId}/skills/${skillId}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Erro ao excluir skill");
      }

      dispatch(showToast({ message: "Skill excluída com sucesso!", severity: ToastSeverity.Success }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};