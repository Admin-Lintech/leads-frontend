import apiClient from "@/api/api";
import type { FreelancerType } from "@/models/freelancerType";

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
