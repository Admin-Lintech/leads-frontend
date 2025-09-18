import type { RouteObject } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import EmailVerification from "../pages/auth/EmailVerification";

export enum AuthRoutes {
  LOGIN = "/login",
  REGISTER = "/register",
  FORGOT_PASSWORD = "/forgot-password",
  EMAIL_VERIFICATION = "/email-verification",
}

const authRoutes: RouteObject[] = [
  {
    element: <Login />,
    path: AuthRoutes.LOGIN,
  },
  {
    element: <Register />,
    path: AuthRoutes.REGISTER,
  },
  {
    element: <ForgotPassword />,
    path: AuthRoutes.FORGOT_PASSWORD,
  },
  {
    element: <EmailVerification />,
    path: AuthRoutes.EMAIL_VERIFICATION,
  },
];

export default authRoutes;
