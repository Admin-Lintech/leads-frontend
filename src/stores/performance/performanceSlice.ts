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
}

const initialState: PerformanceState = {
  jobTypes: null,
  topCities: [],
  connectionsByPeriod: [],
  topInterests: [],
  loading: false,
  error: null,
};

export const fetchJobTypes = createAsyncThunk(
  "performance/fetchJobTypes",
  async () => {
    const response = await apiClient.get("/user/jobs/stats/types");
    return response.data;
  }
);

export const fetchTopCities = createAsyncThunk(
  "performance/fetchTopCities",
  async () => {
    const response = await apiClient.get("/user/jobs/stats/cities");
    return response.data;
  }
);

export const fetchConnectionsByPeriod = createAsyncThunk(
  "performance/fetchConnectionsByPeriod",
  async () => {
    const response = await apiClient.get("/user/connections/stats/period");
    return response.data;
  }
);

export const fetchTopInterests = createAsyncThunk(
  "performance/fetchTopInterests",
  async () => {
    const response = await apiClient.get("/user/jobs/stats/interests");
    return response.data;
  }
);

const performanceSlice = createSlice({
  name: "performance",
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
      .addCase(fetchTopInterests.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTopInterests.fulfilled, (state, action) => {
        state.loading = false;
        state.topInterests = action.payload;
      })
      .addCase(fetchTopInterests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erro ao buscar dados de interesses";
      });
  },
});

export const { setLoading } = performanceSlice.actions;
export default performanceSlice.reducer;
