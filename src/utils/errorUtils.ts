interface SerializableError {
  status?: number;
  data?: any;
  message: string;
}

export const createSerializableError = (error: any): SerializableError => {
  return {
    status: error?.response?.status,
    data: error?.response?.data,
    message: error?.message || "Erro desconhecido",
  };
};

export const getErrorMessage = (
  error: SerializableError | string,
  defaultMessage: string = "Erro desconhecido"
): string => {
  if (typeof error === "string") {
    return error;
  }

  if (error?.status === 401) {
    return "Usuário não encontrado";
  } else if (error?.status === 422) {
    return "Dados inválidos";
  } else if (error?.status && error.status >= 500) {
    return "Erro no servidor. Tente novamente.";
  } else if (!error?.status) {
    return "Erro de conexão. Verifique sua internet.";
  }

  return error?.message || defaultMessage;
};
