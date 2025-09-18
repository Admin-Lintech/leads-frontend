import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "../../hooks/usePagination";
import type { ComplaintsResponse, ComplaintUpdateData } from "../../types/complaint";

export const fetchComplaintsAdmin = createAsyncThunk(
  "admin/fetchComplaints",
  async (props: PaginationFetchProps, { rejectWithValue }) => {
    try {
      const params = {
        page: props.page,
        per_page: props.limit,
        ...props.filters,
      };

      const response = await apiClient.get<ComplaintsResponse>("admin/complaints", { params });

      return {
        data: response.data.data,
        total: response.data.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar denúncias:", error);
      return rejectWithValue("Erro ao carregar denúncias. Tente novamente.");
    }
  }
);

export const updateComplaintAdmin = createAsyncThunk(
  "admin/updateComplaint",
  async ({ id, data }: { id: number; data: ComplaintUpdateData }, { rejectWithValue }) => {
    try {
      await apiClient.put(`/admin/complaints/${id}`, data);
      return { id, data: { ...data, id } };
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || "Erro ao atualizar denúncia";
      return rejectWithValue(errorMessage);
    }
  }
);
