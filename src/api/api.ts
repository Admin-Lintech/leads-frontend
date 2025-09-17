import axios, { type AxiosInstance, type AxiosResponse } from "axios";

// Base URL da API - ajuste conforme seu backend
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

let token: any = {
  token: "",
  createdAt: null,
};

// Criar instância customizada do axios
const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 segundos
  headers: {
    Accept: "application/json",
  },
  withCredentials: true,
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
  async (config: any) => {
    // Verificar se é uma rota de admin (rotas que precisam de token admin)
    const adminRoutes = ['/complaints', '/users', '/transactions', '/skills', '/freelancer-types', '/admin', '/jobs'];
    const isAdminRoute = adminRoutes.some(route => config.url?.startsWith(route));
    
    const token = isAdminRoute 
      ? localStorage.getItem("admin_token")
      : localStorage.getItem("token");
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

    const secretToken = await getSecretToken();

    config.headers = {
      ...config.headers,
      "X-Token": secretToken,
    };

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
      // Verificar se é uma rota de admin para remover o token correto
      const adminRoutes = ['/complaints', '/users', '/transactions', '/skills', '/freelancer-types', '/jobs'];
      const isAdminRoute = adminRoutes.some(route => error.config?.url?.startsWith(route));
      
      if (isAdminRoute) {
        localStorage.removeItem("admin_token");
        // Redirecionar para login admin se necessário
        if (window.location.pathname.startsWith('/admin')) {
          window.location.href = '/admin/login';
        }
      } else {
        localStorage.removeItem("token");
      }
    }

    // Se erro de CSRF (419 no Laravel)
    if (error.response?.status === 419) {
      initializeCSRF();
    }

    return Promise.reject(error);
  }
);

const TOKEN_KEY = import.meta.env.VITE_SECRET_KEY || "anything";

async function generateXToken(secretKey: string, validFor = 60) {
  const encoder = new TextEncoder();
  const timestamp = Math.floor(Date.now() / 1000) + validFor;

  // Importa a chave
  const cryptoKey = await window.crypto.subtle.importKey(
    "raw",
    encoder.encode(secretKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  // Assina o timestamp
  const assinaturaBuffer = await window.crypto.subtle.sign(
    "HMAC",
    cryptoKey,
    encoder.encode(timestamp.toString())
  );

  // Converte para base64
  const assinaturaBytes = new Uint8Array(assinaturaBuffer);
  const assinaturaBase64 = btoa(String.fromCharCode(...assinaturaBytes));

  return `${assinaturaBase64}|${timestamp}`;
}

async function getSecretToken() {
  // Verifica se o token foi gerado há menos de uma hora
  if (token.token && token.createdAt && Date.now() - token.createdAt < 60 * 60 * 1000) {
    return token.token;
  }

  // Gera um token válido por 1 hora
  const newToken = await generateXToken(TOKEN_KEY, 60 * 60);

  // Atualiza o token e a data de criação
  token = {
    token: newToken,
    createdAt: Date.now(),
  };

  return newToken;
}

// Função para inicializar CSRF token (chamar antes das primeiras requisições)
export const initializeCSRF = async (): Promise<void> => {
  try {
    const BASE_URL = import.meta.env.VITE_BASE_URL;

    const secretToken = await getSecretToken();

    await axios.get(`${BASE_URL}/sanctum/csrf-cookie`, {
      headers: {
        "X-Token": secretToken,
      },
      withCredentials: true,
    });
  } catch (error) {
    console.error("Erro ao obter CSRF token:", error);
  }
};

export default apiClient;

// Função para atualizar usuário (incluindo upload de imagem)
export const updateUser = async (data: FormData) => {
  const response = await apiClient.put("/users", data);
  return response.data;
};
