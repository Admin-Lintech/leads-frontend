import apiClient from "./api";

export interface StateLocation {
  id: string;
  label: string;
}

/**
 * Buscar todos os estados disponíveis na plataforma
 */
export const getStates = async (): Promise<string[]> => {
  const response = await apiClient.get("/states");
  return response.data;
};

/**
 * Converter lista de estados em formato para exibição no componente
 */
export const formatStatesForDisplay = (states: string[]): StateLocation[] => {
  return states.map((state) => ({
    // Usar a primeira palavra em lowercase como ID
    id: state.toLowerCase().split(" ")[0].replace(/[^a-z]/g, ""),
    label: state,
  }));
};

/**
 * Mapear estados brasileiros para siglas (mantém compatibilidade com sistema atual)
 */
export const getStateAbbreviation = (stateName: string): string | null => {
  const stateMap: Record<string, string> = {
    "Acre": "AC",
    "Alagoas": "AL",
    "Amapá": "AP",
    "Amazonas": "AM",
    "Bahia": "BA",
    "Ceará": "CE",
    "Distrito Federal": "DF",
    "Espírito Santo": "ES",
    "Goiás": "GO",
    "Maranhão": "MA",
    "Mato Grosso": "MT",
    "Mato Grosso do Sul": "MS",
    "Minas Gerais": "MG",
    "Pará": "PA",
    "Paraíba": "PB",
    "Paraná": "PR",
    "Pernambuco": "PE",
    "Piauí": "PI",
    "Rio de Janeiro": "RJ",
    "Rio Grande do Norte": "RN",
    "Rio Grande do Sul": "RS",
    "Rondônia": "RO",
    "Roraima": "RR",
    "Santa Catarina": "SC",
    "São Paulo": "SP",
    "Sergipe": "SE",
    "Tocantins": "TO",
    // Mapeamentos especiais para nomes em inglês (nesse exato momento de teste o bd consta com nomes em português e ingles. depois eu removo)
    "Alabama": "AL",
    "Florida": "FL",
    "Iowa": "IA",
    "Kansas": "KS",
    "Maine": "ME",
    "Minnesota": "MN",
    "Montana": "MT",
    "Nebraska": "NE",
    "New Jersey": "NJ",
    "New York": "NY",
    "North Carolina": "NC",
    "Ohio": "OH",
    "Oklahoma": "OK",
    "Oregon": "OR",
    "Sao Paulo": "SP",
    "Tennessee": "TN",
    "Virginia": "VA",
    "West Virginia": "WV",
  };

  return stateMap[stateName] || null;
};
