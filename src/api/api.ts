import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from "axios";

// Base URL da API - ajuste conforme seu backend
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// Criar instância customizada do axios
const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 segundos
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true, // Necessário para cookies CSRF
});

// Função para obter CSRF token do cookie
const getCSRFToken = (): string | null => {
  const cookies = document.cookie.split(";");
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split("=");
    if (name === "XSRF-TOKEN") {
      return decodeURIComponent(value);
    }
  }
  return null;
};

// Interceptor de requisição - adiciona token e CSRF token automaticamente
apiClient.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    const csrfToken = getCSRFToken();

    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    // Adicionar CSRF token para métodos que modificam dados
    if (["post", "put", "patch", "delete"].includes(config.method?.toLowerCase() || "")) {
      if (csrfToken) {
        config.headers = {
          ...config.headers,
          "X-XSRF-TOKEN": csrfToken,
        };
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor de resposta - trata erros de autenticação
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    // Se token expirou ou é inválido (401)
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      // Redirecionar para login se necessário
      window.location.href = "/login";
    }

    // Se erro de CSRF (419 no Laravel)
    if (error.response?.status === 419) {
      // Tentar obter novo CSRF token
      window.location.reload();
    }

    return Promise.reject(error);
  }
);

// Função para inicializar CSRF token (chamar antes das primeiras requisições)
export const initializeCSRF = async (): Promise<void> => {
  try {
    await apiClient.get("sanctum/csrf-cookie");
  } catch (error) {
    console.error("Erro ao obter CSRF token:", error);
  }
};

export default apiClient;
