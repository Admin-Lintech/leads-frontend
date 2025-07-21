import type { RouteObject } from "react-router-dom";
import Perfil from "../pages/dashboard/user/Pefil";
import Dashboard from "../pages/dashboard/user/Dashboard";
import Conexoes from "../pages/dashboard/user/Conexoes";

export enum DashboardRoutes {
  PERFIL = "perfil",
  DASHBOARD_HOME = "home",
  CONEXOES = "conexoes",
}

const dashboardRoutes: RouteObject[] = [
  {
    element: <Perfil />,
    path: DashboardRoutes.PERFIL,
  },
  {
    element: <Dashboard />,
    path: DashboardRoutes.DASHBOARD_HOME,
  },
  {
    element: <Conexoes />,
    path: DashboardRoutes.CONEXOES,
  },
];

export default dashboardRoutes;
