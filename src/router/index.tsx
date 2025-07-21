import { createBrowserRouter, Navigate, Outlet, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import authRoutes, { AuthRoutes } from "./authRoutes";
import dashboardRoutes from "./dashboardRoutes";
import { useEffect } from "react";
import { initializeCSRF } from "../api/api";
import Dashboard from "../pages/Dashboard";
import { Alert, Snackbar, type SnackbarCloseReason } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../stores";
import { hideToast } from "../stores/toast";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, element: <Home /> },
      ...authRoutes,
      ...dashboardRoutes,
      /**
       * Rotas privadas
       */
      {
        element: <PrivateRoute />,
        children: [{ path: "/dashboard", element: <Dashboard /> }],
      },
    ],
  },
]);

export default function PrivateRoute() {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to={AuthRoutes.LOGIN} replace />;
}

/**
 * Ponto de entrada principal da aplicação
 */
export function AppRouter() {
  const toast = useAppSelector((state) => state.toast);
  const dispatch = useAppDispatch();

  useEffect(() => {
    initializeCSRF();
  }, []);

  const handleClose = (event?: React.SyntheticEvent | Event, reason?: SnackbarCloseReason) => {
    if (reason === "clickaway") return;
    dispatch(hideToast());
  };

  return (
    <>
      <RouterProvider router={router} />
      <Snackbar
        open={toast.isOpen}
        autoHideDuration={2000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleClose}
          severity={toast.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
}
