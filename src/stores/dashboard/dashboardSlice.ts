import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../api/api";

interface JobTypeData {
  fisico: {
    publicados: number;
    conectados: number;
  };
  remoto: {
    publicados: number;
    conectados: number;
  };
}

interface CityData {
  cidade: string;
  quantidade: number;
}

interface ConnectionData {
  periodo: string;
  conexoes: number;
}

interface InterestData {
  id: number;
  name: string;
  freelancer_type: string;
  count: number;
}

interface PerformanceState {
  jobTypes: JobTypeData | null;
  topCities: CityData[];
  connectionsByPeriod: ConnectionData[];
  topInterests: InterestData[];
  loading: boolean;
  error: string | null;
  performance: {
    connections: {
      used: number;
      remaining: number;
    };
    projects: {
      remote: number;
      local: number;
    };
    leads: {
      remote: number;
      local: number;
    };
  };
  opportunities: {
    jobs: { localJobs: number; remoteJobs: number; name: string }[];
    totalCount: 0;
  };
}

const initialState: PerformanceState = {
  jobTypes: null,
  topCities: [],
  connectionsByPeriod: [],
  topInterests: [],
  loading: false,
  error: null,
  performance: {
    connections: {
      used: 0,
      remaining: 0,
    },
    projects: {
      remote: 0,
      local: 0,
    },
    leads: {
      remote: 0,
      local: 0,
    },
  },
  opportunities: {
    jobs: [{ localJobs: 0, remoteJobs: 0, name: "" }],
    totalCount: 0,
  },
};

export const fetchJobTypes = createAsyncThunk("performance/fetchJobTypes", async () => {
  const response = await apiClient.get("/users/jobs/stats/types");
  return response.data;
});

export const fetchTopCities = createAsyncThunk("performance/fetchTopCities", async () => {
  const response = await apiClient.get("/users/jobs/stats/cities");
  return response.data;
});

export const fetchConnectionsByPeriod = createAsyncThunk(
  "performance/fetchConnectionsByPeriod",
  async () => {
    const response = await apiClient.get("/users/connections/stats/period");
    return response.data;
  }
);

export const fetchPerformance = createAsyncThunk("performance/fetchPerformance", async () => {
  const response = await apiClient.get("/home/performance");
  return response.data;
});

export const fetchOpportunities = createAsyncThunk("performance/fetchOpportunities", async () => {
  const response = await apiClient.get("/home/opportunities");
  return response.data;
});

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobTypes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchJobTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.jobTypes = action.payload;
      })
      .addCase(fetchJobTypes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erro ao buscar dados de tipos de trabalho";
      })
      .addCase(fetchTopCities.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTopCities.fulfilled, (state, action) => {
        state.loading = false;
        state.topCities = action.payload;
      })
      .addCase(fetchTopCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erro ao buscar dados de cidades";
      })
      .addCase(fetchConnectionsByPeriod.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchConnectionsByPeriod.fulfilled, (state, action) => {
        state.loading = false;
        state.connectionsByPeriod = action.payload;
      })
      .addCase(fetchConnectionsByPeriod.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erro ao buscar dados de conexões";
      })
      .addCase(fetchPerformance.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPerformance.fulfilled, (state, action) => {
        state.loading = false;
        state.performance = action.payload;
      })
      .addCase(fetchPerformance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erro ao buscar dados de desempenho";
      })
      .addCase(fetchOpportunities.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOpportunities.fulfilled, (state, action) => {
        state.loading = false;
        state.opportunities = {
          jobs: action.payload.jobs.map((job: any) => ({
            localJobs: job.local_jobs,
            remoteJobs: job.remote_jobs,
            name: job.name,
          })),
          totalCount: action.payload.total_count,
        };
      })
      .addCase(fetchOpportunities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erro ao buscar dados de oportunidades";
      });
  },
});

export const { setLoading } = dashboardSlice.actions;
export default dashboardSlice.reducer;
