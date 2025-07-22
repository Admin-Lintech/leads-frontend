import type { RouteObject } from "react-router-dom";
import Profile from "../pages/dashboard/user/Profile";
import Dashboard from "../pages/dashboard/user/Dashboard";
import Connections from "../pages/dashboard/user/Connections";
import CreateProject from "../pages/dashboard/user/CreateProject";
import DetailsPreviewProject from "../pages/dashboard/user/DetailsPreviewProject";
import ProjectDetailsView from "../pages/dashboard/user/ProjectDetailsView";

export enum DashboardRoutes {
  PROFILE = "/dashboard/perfil",
  DASHBOARD_HOME = "/dashboard/home",
  CONNECTIONS = "/dashboard/conexoes",
  CREATE_PROJECT = "/dashboard/criar-projeto",
  PROJECT_DETAILS = "/dashboard/projetos/:id",
  PROJECT_PREVIEW = "/dashboard/projetos/preview",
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
    path: DashboardRoutes.PROJECT_PREVIEW,
  },
  {
    element: <ProjectDetailsView />,
    path: DashboardRoutes.PROJECT_DETAILS,
  },
];

export default dashboardRoutes;
