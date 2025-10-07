/**
 * Mapear estados brasileiros para siglas (mantém compatibilidade com sistema atual)
 */
export const getStateAbbreviation = (stateName: string): string | null => {
  const stateMap: Record<string, string> = {
    Acre: "AC",
    Alagoas: "AL",
    Amapá: "AP",
    Amazonas: "AM",
    Bahia: "BA",
    Ceará: "CE",
    "Distrito Federal": "DF",
    "Espírito Santo": "ES",
    Goiás: "GO",
    Maranhão: "MA",
    "Mato Grosso": "MT",
    "Mato Grosso do Sul": "MS",
    "Minas Gerais": "MG",
    Pará: "PA",
    Paraíba: "PB",
    Paraná: "PR",
    Pernambuco: "PE",
    Piauí: "PI",
    "Rio de Janeiro": "RJ",
    "Rio Grande do Norte": "RN",
    "Rio Grande do Sul": "RS",
    Rondônia: "RO",
    Roraima: "RR",
    "Santa Catarina": "SC",
    "São Paulo": "SP",
    Sergipe: "SE",
    Tocantins: "TO",
    // Mapeamentos especiais para nomes em inglês (nesse exato momento de teste o bd consta com nomes em português e ingles. depois eu removo)
    Alabama: "AL",
    Florida: "FL",
    Iowa: "IA",
    Kansas: "KS",
    Maine: "ME",
    Minnesota: "MN",
    Montana: "MT",
    Nebraska: "NE",
    "New Jersey": "NJ",
    "New York": "NY",
    "North Carolina": "NC",
    Ohio: "OH",
    Oklahoma: "OK",
    Oregon: "OR",
    "Sao Paulo": "SP",
    Tennessee: "TN",
    Virginia: "VA",
    "West Virginia": "WV",
  };

  return stateMap[stateName] || null;
};

/**
 * Mapear siglas para nomes completos dos estados brasileiros
 */
export const getStateName = (abbreviation: string): string | null => {
  const reverseMap: Record<string, string> = {
    "AC": "Acre",
    "AL": "Alagoas",
    "AP": "Amapá",
    "AM": "Amazonas",
    "BA": "Bahia",
    "CE": "Ceará",
    "DF": "Distrito Federal",
    "ES": "Espírito Santo",
    "GO": "Goiás",
    "MA": "Maranhão",
    "MT": "Mato Grosso",
    "MS": "Mato Grosso do Sul",
    "MG": "Minas Gerais",
    "PA": "Pará",
    "PB": "Paraíba",
    "PR": "Paraná",
    "PE": "Pernambuco",
    "PI": "Piauí",
    "RJ": "Rio de Janeiro",
    "RN": "Rio Grande do Norte",
    "RS": "Rio Grande do Sul",
    "RO": "Rondônia",
    "RR": "Roraima",
    "SC": "Santa Catarina",
    "SP": "São Paulo",
    "SE": "Sergipe",
    "TO": "Tocantins",
  };

  return reverseMap[abbreviation] || null;
};
