import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { getJobs, type Job, type JobsListParams, type JobsListResponse } from "@/api/jobsApi";
import type { PaginationFetchProps, PaginationFetchResponse } from "@/utils/usePagination";

// Estado para a listagem de projetos publicados (simplificado - paginação gerenciada pelo usePagination)
export interface PublishedProjectsState {
  projects: Job[];
  loading: boolean;
  error: string | null;
  sortBy: "created_at" | "title" | "budget";
  orderBy: "asc" | "desc";
}

const initialState: PublishedProjectsState = {
  projects: [],
  loading: false,
  error: null,
  sortBy: "created_at",
  orderBy: "desc",
};

export const fetchPublishedProjects = createAsyncThunk<
  JobsListResponse,
  JobsListParams | undefined,
  { rejectValue: string }
>("publishedProjects/fetchProjects", async (params = {}, { rejectWithValue }) => {
  try {
    const response = await getJobs(params);
    return response;
  } catch (error: any) {
    return rejectWithValue(error.message || "Erro ao carregar projetos");
  }
});

// Thunk compatível com usePagination
export const fetchPublishedProjectsForPagination = createAsyncThunk<
  PaginationFetchResponse<Job>,
  PaginationFetchProps,
  { rejectValue: string }
>("publishedProjects/fetchProjectsForPagination", async (params, { rejectWithValue }) => {
  try {
    const jobParams: JobsListParams = {
      page: params.page,
      per_page: params.limit,
      ...params.filters,
    };
    const response = await getJobs(jobParams);
    return {
      data: response.data,
      total: response.total,
    };
  } catch (error: any) {
    return rejectWithValue(error.message || "Erro ao carregar projetos");
  }
});

const publishedProjectsSlice = createSlice({
  name: "publishedProjects",
  initialState,
  reducers: {
    // Ações para alterar ordenação
    setSortBy: (state, action: PayloadAction<"created_at" | "title" | "budget">) => {
      state.sortBy = action.payload;
    },
    setOrderBy: (state, action: PayloadAction<"asc" | "desc">) => {
      state.orderBy = action.payload;
    },
    setSorting: (
      state,
      action: PayloadAction<{
        sortBy: "created_at" | "title" | "budget";
        orderBy: "asc" | "desc";
      }>
    ) => {
      state.sortBy = action.payload.sortBy;
      state.orderBy = action.payload.orderBy;
    },

    // Limpar dados
    clearProjects: (state) => {
      state.projects = [];
      state.error = null;
    },

    // Limpar erro
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch projetos - pending
      .addCase(fetchPublishedProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Fetch projetos - fulfilled
      .addCase(fetchPublishedProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload.data;
        state.error = null;
      })
      // Fetch projetos - rejected
      .addCase(fetchPublishedProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Erro desconhecido";
        state.projects = [];
      });
  },
});

export const { setSortBy, setOrderBy, setSorting, clearProjects, clearError } =
  publishedProjectsSlice.actions;

export default publishedProjectsSlice.reducer;
