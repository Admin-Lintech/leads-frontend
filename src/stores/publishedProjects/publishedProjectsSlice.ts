import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { getJobs, type Job, type JobsListParams, type JobsListResponse } from "@/api/jobsApi";

// Estado para a listagem de projetos publicados
export interface PublishedProjectsState {
  projects: Job[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  totalProjects: number;
  sortBy: "created_at" | "title" | "budget";
  orderBy: "asc" | "desc";
  perPage: number;
}

const initialState: PublishedProjectsState = {
  projects: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
  totalProjects: 0,
  sortBy: "created_at",
  orderBy: "desc",
  perPage: 10,
};

// Thunk para buscar projetos
export const fetchPublishedProjects = createAsyncThunk<
  JobsListResponse,
  JobsListParams | undefined,
  { rejectValue: string }
>(
  "publishedProjects/fetchProjects",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await getJobs(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || "Erro ao carregar projetos");
    }
  }
);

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
      state.currentPage = 1; // Reset para primeira página ao alterar ordenação
    },
    
    // Ações para paginação
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setPerPage: (state, action: PayloadAction<number>) => {
      state.perPage = action.payload;
      state.currentPage = 1; // Reset para primeira página ao alterar itens por página
    },
    
    // Limpar dados
    clearProjects: (state) => {
      state.projects = [];
      state.error = null;
      state.currentPage = 1;
      state.totalPages = 1;
      state.totalProjects = 0;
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
        state.currentPage = action.payload.current_page;
        state.totalPages = action.payload.last_page;
        state.totalProjects = action.payload.total;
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

export const {
  setSortBy,
  setOrderBy,
  setSorting,
  setCurrentPage,
  setPerPage,
  clearProjects,
  clearError,
} = publishedProjectsSlice.actions;

export default publishedProjectsSlice.reducer;
