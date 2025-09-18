import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/api";
import type { PaginationFetchProps, PaginationFetchResponse } from "../../hooks/usePagination";
import type { Transaction } from "../../models/transactions";

export const fetchTransactionsAdmin = createAsyncThunk(
  "admin/fetchTransactions",
  async (props: PaginationFetchProps, { rejectWithValue }) => {
    try {
      const params = {
        page: props.page,
        per_page: props.limit,
        ...props.filters,
      };

      const response = await apiClient.get<{ data: Transaction[]; total: number }>(
        "admin/transactions",
        { params }
      );

      return {
        data: response.data.data,
        total: response.data.total,
      } as PaginationFetchResponse;
    } catch (error: any) {
      console.error("Erro ao buscar transações:", error);
      return rejectWithValue("Erro ao carregar transações. Tente novamente.");
    }
  }
);
