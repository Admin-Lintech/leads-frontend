import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "../../hooks/usePagination";
import type { UsersResponse } from "../../types/admin";

export const fetchUsersAdmin = createAsyncThunk(
  "admin/fetchUsers",
  async (props: PaginationFetchProps, { rejectWithValue }) => {
    try {
      const params = {
        page: props.page,
        per_page: props.limit,
        ...props.filters,
      };

      const response = await apiClient.get<UsersResponse>("admin/users", { params });

      return {
        data: response.data.data,
        total: response.data.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar usuários:", error);
      return rejectWithValue("Erro ao carregar usuários. Tente novamente.");
    }
  }
);

export const blockUserAdmin = createAsyncThunk(
  "admin/blockUser",
  async (userId: number, { rejectWithValue }) => {
    try {
      const response = await apiClient.patch(`admin/users/${userId}/block`);
      return { userId, userData: response.data.data };
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao bloquear/desbloquear usuário";
      return rejectWithValue(errorMessage);
    }
  }
);

export const deleteUserAdmin = createAsyncThunk(
  "admin/deleteUser",
  async (userId: number, { rejectWithValue }) => {
    try {
      await apiClient.delete(`admin/users/${userId}`);
      return userId;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao excluir usuário";
      return rejectWithValue(errorMessage);
    }
  }
);

export const updateUserAdmin = createAsyncThunk(
  "admin/updateUser",
  async ({ userId, userData }: { userId: number; userData: any }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`admin/users/${userId}`, userData);
      return { userId, userData: response.data.data };
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao atualizar usuário";
      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchUserDetailsAdmin = createAsyncThunk(
  "admin/fetchUserDetails",
  async (userId: number, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(`admin/users/${userId}`);
      return response.data;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao carregar detalhes do usuário";
      return rejectWithValue(errorMessage);
    }
  }
);
