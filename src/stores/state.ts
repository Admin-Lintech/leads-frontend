import apiClient from "@/api/api";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface StatesState {
  states: string[];
  formattedStates: StateLocation[];
}

const initialState: StatesState = {
  states: [],
  formattedStates: [],
};

const statesSlice = createSlice({
  name: "states",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getStates.fulfilled, (state, action: PayloadAction<string[]>) => {
      state.states = action.payload;
      state.formattedStates = action.payload.map((stateAbbr) => ({
        id: stateAbbr.toLowerCase(),
        label: getStateFullName(stateAbbr),
      }));
    });
  },
});

export interface StateLocation {
  id: string;
  label: string;
}

/**
 * Mapeia sigla do estado para nome completo
 */
export const getStateFullName = (abbreviation: string): string => {
  const stateMap: Record<string, string> = {
    'AC': 'Acre',
    'AL': 'Alagoas',
    'AP': 'Amapá',
    'AM': 'Amazonas',
    'BA': 'Bahia',
    'CE': 'Ceará',
    'DF': 'Distrito Federal',
    'ES': 'Espírito Santo',
    'GO': 'Goiás',
    'MA': 'Maranhão',
    'MT': 'Mato Grosso',
    'MS': 'Mato Grosso do Sul',
    'MG': 'Minas Gerais',
    'PA': 'Pará',
    'PB': 'Paraíba',
    'PR': 'Paraná',
    'PE': 'Pernambuco',
    'PI': 'Piauí',
    'RJ': 'Rio de Janeiro',
    'RN': 'Rio Grande do Norte',
    'RS': 'Rio Grande do Sul',
    'RO': 'Rondônia',
    'RR': 'Roraima',
    'SC': 'Santa Catarina',
    'SP': 'São Paulo',
    'SE': 'Sergipe',
    'TO': 'Tocantins',
  };

  return stateMap[abbreviation.toUpperCase()] || abbreviation;
};

/**
 * Buscar todos os estados disponíveis na plataforma
 */
export const getStates = createAsyncThunk<string[]>("states/getStates", async () => {
  const response = await apiClient.get("/states");
  return response.data;
});

export default statesSlice.reducer;
