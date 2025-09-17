import { createBrowserRouter, Navigate, Outlet, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import authRoutes, { AuthRoutes } from "./authRoutes";
import dashboardRoutes, { DashboardRoutes } from "./dashboardRoutes";
import { useEffect } from "react";
import { initializeCSRF } from "../api/api";
import { Alert, Snackbar, type SnackbarCloseReason } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../stores";
import { hideToast } from "../stores/toast";
import { fetchUser } from "@/stores/auth/authActions";
import { fetchSettings } from "@/stores/settings";
import { getStates } from "@/stores/state";
import { getFreelancerTypes } from "@/stores/project/projectAction";
import CookieModal from "@/components/common/CookieModal";
import TermsOfService from "@/pages/legal/TermsOfService";
import PrivacyPolicy from "@/pages/legal/PrivacyPolicy";
import HowItWorks from "@/pages/howItWorks/HowItWorks";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, element: <Home /> },
      ...authRoutes,
      /**
       * Rotas privadas
       */
      {
        element: <PrivateRoute />,
        children: [...dashboardRoutes],
      },
      {
        element: <TermsOfService />,
        path: DashboardRoutes.TERMS_OF_SERVICE,
      },
      {
        element: <PrivacyPolicy />,
        path: DashboardRoutes.PRIVACY_POLICY,
      },
      {
        element: <HowItWorks />,
        path: DashboardRoutes.HOW_IT_WORKS,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function PrivateRoute() {
  const token = localStorage.getItem("token");
  const { emailVerificationRequired } = useAppSelector((state) => state.auth);

  if (!token) {
    return <Navigate to={AuthRoutes.LOGIN} replace />;
  }

  if (emailVerificationRequired) {
    return <Navigate to={AuthRoutes.EMAIL_VERIFICATION} replace />;
  }

  return <Outlet />;
}

/**
 * Ponto de entrada principal da aplicação
 */
export function AppRouter() {
  const toast = useAppSelector((state) => state.toast);
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    initializeCSRF();
    dispatch(getStates());
    dispatch(getFreelancerTypes());
  }, []);

  useEffect(() => {
    if (token) {
      dispatch(fetchUser());
      dispatch(fetchSettings());
    }
  }, [token]);

  const handleClose = (_event?: React.SyntheticEvent | Event, reason?: SnackbarCloseReason) => {
    if (reason === "clickaway") return;
    setTimeout(() => {
      dispatch(hideToast());
    }, 500);
  };

  return (
    <>
      <RouterProvider router={router} />
      <CookieModal />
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
