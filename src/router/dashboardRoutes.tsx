import type { RouteObject } from "react-router-dom";
import Profile from "../pages/dashboard/user/Profile";
import Dashboard from "../pages/dashboard/user/Dashboard";
import Connections from "../pages/dashboard/user/Connections";
import CreateProject from "../pages/dashboard/user/CreateProject";
import ProjectDetailsView from "../pages/dashboard/user/ProjectDetailsView";
import MyProjects from "@/pages/dashboard/user/MyProjects";
import PublishedProjects from "@/pages/dashboard/user/PublishedProjects";
import MyComplaints from "@/pages/dashboard/user/MyComplaints";
import BuyConnections from "@/pages/dashboard/freelancer/BuyConnections";
import ManageConnections from "@/pages/dashboard/freelancer/ManageConnections";
import Notifications from "@/pages/dashboard/user/Notifications";
import TermsOfService from "../pages/legal/TermsOfService";
import PrivacyPolicy from "../pages/legal/PrivacyPolicy";
import HowItWorks from "../pages/howItWorks/HowItWorks";

export enum DashboardRoutes {
  PROFILE = "/dashboard/perfil",
  DASHBOARD_HOME = "/dashboard/home",
  CONNECTIONS = "/dashboard/conexoes",
  CREATE_PROJECT = "/dashboard/criar-projeto",
  MY_PROJECTS = "/dashboard/meus-projetos",
  PUBLISHED_PROJECTS = "/dashboard/projetos-publicados",
  MY_COMPLAINTS = "/dashboard/minhas-denuncias",
  PROJECT_DETAILS = "/dashboard/projetos/:id",
  PROJECT_PREVIEW = "/dashboard/projetos/preview",
  BUY_CONNECTIONS = "/dashboard/conexoes/comprar",
  MANAGE_CONNECTIONS = "/dashboard/conexoes/gerenciar",
  NOTIFICATIONS = "/dashboard/notificacoes",
  TERMS_OF_SERVICE = "/termos-de-uso",
  PRIVACY_POLICY = "/politica-de-privacidade",
  HOW_IT_WORKS = "/como-funciona",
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
    element: <MyProjects />,
    path: DashboardRoutes.MY_PROJECTS,
  },
  {
    element: <PublishedProjects />,
    path: DashboardRoutes.PUBLISHED_PROJECTS,
  },
  {
    element: <MyComplaints />,
    path: DashboardRoutes.MY_COMPLAINTS,
  },
  {
    element: <ProjectDetailsView />,
    path: DashboardRoutes.PROJECT_DETAILS,
  },
  {
    element: <ManageConnections />,
    path: DashboardRoutes.MANAGE_CONNECTIONS,
  },
  {
    element: <BuyConnections />,
    path: DashboardRoutes.BUY_CONNECTIONS,
  },
  {
    element: <Notifications />,
    path: DashboardRoutes.NOTIFICATIONS,
  },
  {
    element: <HowItWorks />,
    path: DashboardRoutes.HOW_IT_WORKS,
  },
];

export default dashboardRoutes;
