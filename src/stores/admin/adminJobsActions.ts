import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "../../hooks/usePagination";
import type { JobsResponse } from "../../types/admin";

export const fetchJobsAdmin = createAsyncThunk(
  "admin/fetchJobs",
  async (props: PaginationFetchProps, { rejectWithValue }) => {
    try {
      const params = {
        page: props.page,
        per_page: props.limit,
        ...props.filters,
      };

      const response = await apiClient.get<JobsResponse>("admin/jobs", { params });

      return {
        data: response.data.data,
        total: response.data.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar projetos:", error);
      return rejectWithValue("Erro ao carregar projetos. Tente novamente.");
    }
  }
);

export const deleteJobAdmin = createAsyncThunk(
  "admin/deleteJob",
  async (jobId: number, { rejectWithValue }) => {
    try {
      await apiClient.delete(`admin/jobs/${jobId}`);
      return jobId;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao excluir projeto";
      return rejectWithValue(errorMessage);
    }
  }
);

export const updateJobAdmin = createAsyncThunk(
  "admin/updateJob",
  async ({ id, data }: { id: number; data: any }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(`admin/jobs/${id}`, data);
      return { jobId: id, jobData: response.data.data };
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao atualizar projeto";
      return rejectWithValue(errorMessage);
    }
  }
);

export const fetchJobDetailsAdmin = createAsyncThunk(
  "admin/fetchJobDetails",
  async (jobId: number, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(`admin/jobs/${jobId}`);
      return response.data;
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao buscar detalhes do projeto";
      return rejectWithValue(errorMessage);
    }
  }
);
