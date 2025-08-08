import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { store } from "./stores/index.ts";
import { Provider } from "react-redux";
import { AppRouter } from "./router/index.tsx";
import { ThemeProvider } from "@mui/material";
import theme from "./theme/index.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Criar instância do QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <Provider store={store}>
          <AppRouter />
        </Provider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>
);
