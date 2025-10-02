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
import apiClient from "@/api/api";

export const fetchFreelancerTypes = () => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      const response = await apiClient.get("/admin/freelancer-types");
      const data = response.data;
      
      // Como não temos paginação no backend para este endpoint, criamos uma estrutura de paginação manual
      const paginatedResponse: FreelancerTypePaginatedResponse = {
        data: data || [],
        current_page: 1,
        last_page: 1,
        per_page: data?.length || 0,
        total: data?.length || 0,
      };
      
      dispatch(setFreelancerTypes(paginatedResponse));
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Erro ao carregar tipos de freelancer";
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const createFreelancerType = (data: CreateFreelancerTypeData) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      const response = await apiClient.post("/admin/freelancer-types", data);
      const result = response.data;
      dispatch(addFreelancerType(result.data));
      dispatch(showToast({ message: "Tipo de freelancer criado com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error: any) {
      let errorMessage = error?.response?.data?.message || error?.message || "Erro ao criar tipo de freelancer";
      
      if (error?.response?.status === 422 && error?.response?.data?.errors) {
        const errors = error.response.data.errors;
        const errorMessages = errors.map((err: any) => err.message).join('; ');
        errorMessage = errorMessages || errorMessage;
      }
      
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const updateFreelancerTypeAction = (data: UpdateFreelancerTypeData) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      const response = await apiClient.put(`/admin/freelancer-types/${data.id}`, {
        name: data.name,
        skills: data.skills || []
      });
      const result = response.data;
      dispatch(updateFreelancerType(result.data));
      dispatch(showToast({ message: "Tipo de freelancer atualizado com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error: any) {
      let errorMessage = error?.response?.data?.message || error?.message || "Erro ao atualizar tipo de freelancer";
      
      if (error?.response?.status === 422 && error?.response?.data?.errors) {
        const errors = error.response.data.errors;
        const errorMessages = errors.map((err: any) => err.message).join('; ');
        errorMessage = errorMessages || errorMessage;
      }
      
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const deleteFreelancerType = (id: number) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    
    try {
      await apiClient.delete(`/admin/freelancer-types/${id}`);

      dispatch(removeFreelancerType(id));
      dispatch(showToast({ message: "Tipo de freelancer excluído com sucesso!", severity: ToastSeverity.Success }));
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Erro ao excluir tipo de freelancer";
      dispatch(setError(errorMessage));
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };
};

// Actions para gerenciar skills
export const fetchSkillsForFreelancerType = (freelancerTypeId: number) => {
  return async (dispatch: AppDispatch) => {
    try {
      const response = await apiClient.get(`/admin/freelancer-types/${freelancerTypeId}/skills`);
      const skills: Skill[] = response.data;
      return skills;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Erro ao carregar skills";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const createSkillForFreelancerType = (freelancerTypeId: number, data: CreateSkillData) => {
  return async (dispatch: AppDispatch) => {
    try {
      const response = await apiClient.post(`/admin/freelancer-types/${freelancerTypeId}/skills`, data);
      const result = response.data;
      dispatch(showToast({ message: "Skill criada com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Erro ao criar skill";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const updateSkillForFreelancerType = (freelancerTypeId: number, data: UpdateSkillData) => {
  return async (dispatch: AppDispatch) => {
    try {
      const response = await apiClient.put(`/admin/freelancer-types/${freelancerTypeId}/skills/${data.id}`, { name: data.name });
      const result = response.data;
      dispatch(showToast({ message: "Skill atualizada com sucesso!", severity: ToastSeverity.Success }));
      return result.data;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Erro ao atualizar skill";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};

export const deleteSkillForFreelancerType = (freelancerTypeId: number, skillId: number) => {
  return async (dispatch: AppDispatch) => {
    try {
      await apiClient.delete(`/admin/freelancer-types/${freelancerTypeId}/skills/${skillId}`);
      

      dispatch(showToast({ message: "Skill excluída com sucesso!", severity: ToastSeverity.Success }));
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || "Erro ao excluir skill";
      dispatch(showToast({ message: errorMessage, severity: ToastSeverity.Error }));
      throw error;
    }
  };
};