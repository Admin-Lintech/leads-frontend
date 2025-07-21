import type { RouteObject } from "react-router-dom";
import Profile from "../pages/dashboard/user/Profile";
import Dashboard from "../pages/dashboard/user/Dashboard";
import Connections from "../pages/dashboard/user/Connections";
import CreateProject from "../pages/dashboard/user/CreateProject";
import DetailsPreviewProject from "@/pages/dashboard/user/DetailsPreviewProjec";

export enum DashboardRoutes {
  PROFILE = "/dashboard/perfil",
  DASHBOARD_HOME = "/dashboard/home",
  CONNECTIONS = "/dashboard/conexoes",
  CREATE_PROJECT = "/dashboard/criar-projeto",
  DETAILS_PREVIEW_PROJECT = "/dashboard/projetos/:id",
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
  {
    element: <DetailsPreviewProject />,
    path: DashboardRoutes.DETAILS_PREVIEW_PROJECT,
  }
];

export default dashboardRoutes;
