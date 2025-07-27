import type { RouteObject } from "react-router-dom";
import Profile from "../pages/dashboard/user/Profile";
import Dashboard from "../pages/dashboard/user/Dashboard";
import Connections from "../pages/dashboard/user/Connections";
import BuyConnections from "@/pages/dashboard/freelancer/BuyConnections";
import CreateProject from "../pages/dashboard/user/CreateProject";
import ProjectDetailsView from "../pages/dashboard/user/ProjectDetailsView";
import ManageConnections from "@/pages/dashboard/freelancer/ManageConnections";

export enum DashboardRoutes {
  PROFILE = "/dashboard/perfil",
  DASHBOARD_HOME = "/dashboard/home",
  CONNECTIONS = "/dashboard/conexoes",
  BUY_CONNECTIONS = "/dashboard/conexoes/comprar",
  CREATE_PROJECT = "/dashboard/criar-projeto",
  PROJECT_DETAILS = "/dashboard/projetos/:id",
  PROJECT_PREVIEW = "/dashboard/projetos/preview",
  MANAGE_CONNECTIONS = "/dashboard/conexoes/gerenciar",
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
    element: <BuyConnections />,
    path: DashboardRoutes.BUY_CONNECTIONS,
  },
  {
    element: <CreateProject />,
    path: DashboardRoutes.CREATE_PROJECT,
  },
  {
    element: <ProjectDetailsView />,
    path: DashboardRoutes.PROJECT_DETAILS,
  },
  {
    element: <ManageConnections />,
    path: DashboardRoutes.MANAGE_CONNECTIONS,
  },
];

export default dashboardRoutes;
