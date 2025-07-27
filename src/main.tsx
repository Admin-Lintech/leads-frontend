import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { store } from "./stores/index.ts";
import { Provider } from "react-redux";
import { AppRouter } from "./router/index.tsx";
import { ThemeProvider } from "@mui/material";
import theme from "./theme/index.ts";
import "dayjs/locale/pt-br";
import dayjs from "dayjs";

dayjs.locale("pt-br");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <AppRouter />
      </Provider>
    </ThemeProvider>
  </StrictMode>
);
