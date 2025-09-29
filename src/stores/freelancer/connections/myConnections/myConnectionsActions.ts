import apiClient from "@/api/api";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { MyConnectionsState } from "./myConnections";
import type { PaginationFetchProps, PaginationFetchResponse } from "@/hooks/usePagination";
import type { Transaction } from "@/models/transactions";

export const fetchConnectionStats = createAsyncThunk("myConnections/fetchStats", async () => {
  const response = await apiClient.get("users/connections/stats");

  return response.data as MyConnectionsState["stats"];
});

export const fetchConnectionsState = createAsyncThunk("myConnections/fetchState", async () => {
  const response = await apiClient.get("users/connections/");

  return response.data as MyConnectionsState["connections"];
});

export const fetchTransactionHistory = createAsyncThunk(
  "myConnections/fetchTransactionHistory",
  async (props: PaginationFetchProps) => {
    const response = await apiClient.get("users/connections/transaction-history", {
      params: {
        month: props.filters?.month,
        year: props.filters?.year,
        page: props.page,
        limit: props.limit,
      },
    });

    return {
      data: response.data.data as Transaction[],
      total: response.data.total as number,
    } as PaginationFetchResponse;
  }
);
