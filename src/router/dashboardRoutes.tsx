import type { RouteObject } from "react-router-dom";
import Profile from "../pages/dashboard/user/Profile";
import Dashboard from "../pages/dashboard/user/Dashboard";
import Connections from "../pages/dashboard/user/Connections";
import CreateProject from "../pages/dashboard/user/CreateProject";

export enum DashboardRoutes {
  PROFILE = "/dashboard/perfil",
  DASHBOARD_HOME = "/dashboard/home",
  CONNECTIONS = "/dashboard/conexoes",
  CREATE_PROJECT = "/dashboard/criar-projeto",
}

const dashboardRoutes: RouteObject[] = [
  {
    element: <Profile />,
    path: DashboardRoutes.PROFILE,
  },
  {
    element: <Dashboard />,
    path: DashboardRoutes.DASHBOARD_HOME,
  },
  {
    element: <Connections />,
    path: DashboardRoutes.CONNECTIONS,
  },
  {
    element: <CreateProject />,
    path: DashboardRoutes.CREATE_PROJECT,
  },
];

export default dashboardRoutes;
