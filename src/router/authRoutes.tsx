import type { RouteObject } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

export enum AuthRoutes {
  LOGIN = "/login",
  REGISTER = "/register",
  FORGOT_PASSWORD = "/forgot-password",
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
];

export default authRoutes;
