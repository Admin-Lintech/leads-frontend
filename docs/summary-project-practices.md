
# Resumo das Práticas e Padrões do Projeto

## 📋 Visão Geral do Projeto
- **Descrição breve do projeto**: Frontend para a plataforma "Leads", construído como uma Single Page Application (SPA).
- **Arquitetura geral**: A aplicação utiliza uma arquitetura baseada em componentes com React, gerenciamento de estado centralizado com Redux Toolkit, e comunicação com o backend via API REST.
- **Tecnologias principais utilizadas**:
  - **Framework**: React 19
  - **Linguagem**: TypeScript
  - **Build Tool**: Vite
  - **Gerenciamento de Estado**: Redux Toolkit, TanStack React Query
  - **Roteamento**: React Router DOM
  - **UI Kit**: Material-UI (MUI)
  - **Formulários**: React Hook Form com Zod para validação
  - **Cliente HTTP**: Axios
  - **Estilização**: Emotion (via MUI) e CSS puro.

## 🎨 Frontend

### Gerenciamento de Estado
- **Redux Toolkit**: Utilizado para gerenciar o estado global da aplicação, como autenticação de usuário (`authSlice`, `adminSlice`), configurações globais (`settingsSlice`), e toasts/notificações (`toastSlice`). As ações assíncronas (thunks) são usadas para interagir com a API e despachar as mudanças de estado.
- **TanStack React Query**: Empregado para gerenciar o estado do servidor, cache de requisições, e paginação (`usePagination`). Ele simplifica a busca, o cache, a sincronização e a atualização de dados da API.

### Hooks Customizados
- **`usePagination.ts`**: Hook robusto para gerenciar paginação, seja com dados locais ou buscando de uma API. Ele integra-se com Redux (para despachar `fetchData` thunks) e React Query (para cache e gerenciamento de estado da paginação).
  - **Uso**: `const { pageData, page, setPage, total } = usePagination({ key: 'minha-chave', fetchData: meuThunkDeBusca, limit: 10 });`
  - **Parâmetros**: `fetchData` (um Redux thunk), `key` (chave para o React Query), `limit` (itens por página), `initialData` (para paginação local).
  - **Retorno**: Um objeto com os dados da página atual, estado de carregamento, total de itens, e funções para navegar entre as páginas.
- **`useDebounce.ts` / `useDebounceValue.ts`**: Utilitários para debounce. `useDebounce` é para funções (ex: callbacks de eventos) e `useDebounceValue` é para valores (ex: inputs de busca), evitando execuções excessivas.
  - **Uso**: `const debouncedSearch = useDebounce(handleSearch, 500);` ou `const debouncedValue = useDebounceValue(searchTerm, 500);`

### Componentes e Padrões UI
- **Estrutura de componentes**: Os componentes são organizados por funcionalidade/página em `src/components` (ex: `auth`, `dashboard`, `common`).
- **Padrões de props e tipagem**: As props são tipadas com interfaces TypeScript. Componentes reutilizáveis como `ConfirmationModal` recebem props para título, mensagem, callbacks (`onConfirm`, `onClose`), e estado de carregamento.
- **Convenções de nomenclatura**:
  - **Componentes**: PascalCase (ex: `ConfirmationModal.tsx`).
  - **Arquivos de hook**: camelCase com o prefixo `use` (ex: `usePagination.ts`).
- **Padrões de estilização**: A estilização é primariamente feita com o sistema `sx` do Material-UI, que utiliza Emotion por baixo dos panos. CSS global é usado para estilos base em `index.css`.

### Roteamento
- **Estrutura de rotas**: As rotas são definidas em `src/router` e modularizadas em arquivos como `authRoutes.ts`, `dashboardRoutes.ts`, e `adminRoutes.ts`. O arquivo principal `router/index.tsx` consolida todas as rotas.
- **Proteção de rotas**:
  - `PrivateRoute`: Verifica a existência de um `token` no `localStorage`. Se não houver, redireciona para a página de login.
  - `PrivateAdminRoute`: Similar ao `PrivateRoute`, mas para o `admin_token`.
- **Navegação**: Utiliza os componentes `Link` e `Navigate` do `react-router-dom`.

### Formulários
- **Bibliotecas utilizadas**: `react-hook-form` para gerenciamento do estado do formulário e `zod` para validação de schema. O resolver `@hookform/resolvers/zod` conecta os dois.
- **Padrões de validação**: Schemas de validação são definidos com `zod` e aplicados aos formulários através do `useForm` hook.

### Requisições HTTP
- **Configuração do cliente HTTP**: Um cliente `axios` pré-configurado (`apiClient`) é definido em `src/api/api.ts`. Ele inclui `baseURL`, `timeout` e `headers` padrão.
- **Interceptors e middlewares**:
  - **Request Interceptor**: Adiciona automaticamente o token de autorização (`Bearer ${token}`) e um token de segurança (`X-Token`) a todas as requisições. Ele diferencia entre rotas de usuário e de admin para pegar o token correto. Também anexa o token CSRF (`X-XSRF-TOKEN`) para requisições de escrita (`POST`, `PUT`, etc.).
  - **Response Interceptor**: Trata erros de autenticação (status `401`), removendo o token inválido do `localStorage`, e erros de CSRF (status `419`), tentando reinicializar o token.
- **CSRF**: A função `initializeCSRF` é chamada no início da aplicação para obter o cookie CSRF do backend (Laravel Sanctum).

## 🔧 Utilitários e Helpers

### Funções Utilitárias
- **`api.ts`**: Contém `generateXToken` e `getSecretToken` para criar um token de curta duração (`X-Token`) para proteção adicional das requisições.
- **`dayjs`**: Configurado para o locale `pt-br` em `main.tsx` para formatação de datas.

### Constantes
- **Enums**: Tipos enumerados como `Experience` em `src/interfaces/user/projects/types.ts` são usados para padronizar valores.
- **Variáveis de Ambiente**: As variáveis de ambiente são acessadas via `import.meta.env` (padrão do Vite), como `VITE_API_URL`.

## 📝 Convenções de Código

### Nomenclatura
- **Arquivos**: PascalCase para componentes React (`MeuComponente.tsx`), camelCase para outros arquivos (`meuHook.ts`).
- **Variáveis**: camelCase.
- **Funções**: camelCase.
- **Componentes**: PascalCase.
- **Interfaces**: PascalCase (ex: `PaginationResponse`).

### Estrutura de Pastas
- **`src/api`**: Configuração do cliente Axios.
- **`src/components`**: Componentes React, organizados por feature.
- **`src/hooks`**: Hooks customizados.
- **`src/interfaces`**: Definições de tipos e interfaces, separadas por contexto (`user`, `shared`).
- **`src/layouts`**: Componentes de layout de página.
- **`src/pages`**: Componentes que representam páginas completas.
- **`src/router`**: Configuração de roteamento.
- **`src/stores`**: Lógica do Redux Toolkit (slices, actions, store).
- **`src/theme`**: Configuração do tema do Material-UI.

### Git
- Não especificado no projeto, mas recomenda-se seguir padrões como Conventional Commits.

## 🧪 Testes
- Não há uma estrutura de testes configurada no projeto atualmente.

## 📦 Build e Deploy
- **Scripts de build**:
  - `dev`: Inicia o servidor de desenvolvimento do Vite.
  - `build`: Gera a build de produção.
  - `lint`: Executa o ESLint para análise estática do código.
- **Variáveis de ambiente**: Gerenciadas pelo Vite através de arquivos `.env`.
- **Alias de Path**: O alias `@` está configurado para apontar para a pasta `src`, facilitando importações absolutas.
