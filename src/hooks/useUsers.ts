import { useState } from "react";
import apiClient from "../api/api";
import type { User, UsersResponse, UserFilters } from "../types/admin";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    per_page: 15,
    total: 0,
  });

  const fetchUsers = async (filters: UserFilters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get("/users", { params: filters });
      const data: UsersResponse = response.data;
      
      setUsers(data.data);
      setPagination({
        current_page: data.current_page,
        last_page: data.last_page,
        per_page: data.per_page,
        total: data.total,
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar usuários");
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id: number, userData: Partial<User>) => {
    try {
      const response = await apiClient.put(`/users/${id}`, userData);
      // Atualizar o usuário na lista local
      setUsers(prev => 
        prev.map(user => 
          user.id === id ? { ...user, ...response.data.data } : user
        )
      );
      return response.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "Erro ao atualizar usuário");
    }
  };

  const blockUser = async (id: number) => {
    try {
      const response = await apiClient.patch(`/users/${id}/block`);
      // Atualizar o usuário na lista local
      setUsers(prev => 
        prev.map(user => 
          user.id === id ? { ...user, ...response.data.data } : user
        )
      );
      return response.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "Erro ao bloquear/desbloquear usuário");
    }
  };

  const deleteUser = async (id: number) => {
    try {
      await apiClient.delete(`/users/${id}`);
      // Remover o usuário da lista local
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "Erro ao excluir usuário");
    }
  };

  return {
    users,
    loading,
    error,
    pagination,
    fetchUsers,
    updateUser,
    blockUser,
    deleteUser,
  };
};
