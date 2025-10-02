import { createBrowserRouter, Navigate, Outlet, RouterProvider, useNavigate } from "react-router-dom";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import authRoutes, { AuthRoutes } from "./authRoutes";
import dashboardRoutes, { DashboardRoutes } from "./dashboardRoutes";
import adminRoutes, { AdminRoutes } from "./adminRoutes";
import { useEffect } from "react";
import { initializeCSRF } from "../api/api";
import { Alert, Snackbar, type SnackbarCloseReason } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../stores";
import { hideToast, showToast, ToastSeverity } from "../stores/toast";
import { fetchUser } from "@/stores/auth/authActions";
// import { fetchAdmin } from "@/stores/admin/adminActions";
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
       * Rotas de admin
       */
      ...adminRoutes.filter((route) => route.path === AdminRoutes.LOGIN),
      {
        element: <PrivateAdminRoute />,
        children: adminRoutes.filter((route) => route.path !== AdminRoutes.LOGIN),
      },
      /**
       * Rotas privadas
       */
      {
        element: <PrivateRoute />,
        children: [...dashboardRoutes],
      },
      /**
       * Rotas públicas (termos de serviço e política de privacidade)
       * TODO: colocar as rotas ebaixo em um arquivo seprado, algo como publicRoutes.tsx
       */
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

export function PrivateAdminRoute() {
  const token = localStorage.getItem("admin_token");
  const { isAuthenticated, admin } = useAppSelector((state) => state.admin);

  // Se não há token, redireciona para login
  if (!token) {
    return <Navigate to={AdminRoutes.LOGIN} replace />;
  }

  // Se há token mas não está autenticado no estado Redux, aguarda a inicialização
  // Isso previne o loop de redirecionamento
  if (token && !isAuthenticated && !admin) {
    // Pode adicionar um loading spinner aqui se necessário
    return null;
  }

  return <Outlet />;
}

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
  const adminToken = useAppSelector((state) => state.admin.token);
  const user = useAppSelector((state) => state.auth.user);
  // const navigate = useNavigate(); -- não pode usar aqui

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

  useEffect(() => {
    if (adminToken) {
      // TODO: Implementar rota admin/me no backend
      // dispatch(fetchAdmin());
    }
  }, [adminToken]);

  useEffect(() => {
    if (user && user.status === 'inativo') {
      localStorage.removeItem('token');
      
      dispatch(
        showToast({
          message: 'Sua conta foi bloqueada. Entre em contato com o suporte.',
          severity: ToastSeverity.Error,
        })
      );
      
      window.location.href = '/auth/login';
    }
  }, [user, dispatch]);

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
