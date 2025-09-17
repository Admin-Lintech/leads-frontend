import { Navigate, type RouteObject } from "react-router-dom";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import UserManagement from "@/pages/admin/UserManagement";
import ComplaintModeration from "@/pages/admin/ComplaintModeration";
import ProjectManagement from "@/pages/admin/ProjectManagement";
import FreelancerTypeManagement from "@/pages/admin/FreelancerTypeManagement";

export enum AdminRoutes {
  LOGIN = "/admin/login",
  DASHBOARD = "/admin/dashboard",
  USER_MANAGEMENT = "/admin/usuarios",
  COMPLAINT_MODERATION = "/admin/denuncias",
  PROJECT_MANAGEMENT = "/admin/projetos",
  FREELANCER_TYPE_MANAGEMENT = "/admin/categorias",
  ADMIN = "/admin"
}

const adminRoutes: RouteObject[] = [
  {
    element: <Navigate to={AdminRoutes.LOGIN} replace />,
    path: AdminRoutes.ADMIN,
  },
  {
    element: <AdminLogin />,
    path: AdminRoutes.LOGIN,
  },
  {
    element: <AdminDashboard />,
    path: AdminRoutes.DASHBOARD,
  },
  {
    element: <UserManagement />,
    path: AdminRoutes.USER_MANAGEMENT,
  },
  {
    element: <ComplaintModeration />,
    path: AdminRoutes.COMPLAINT_MODERATION,
  },
  {
    element: <ProjectManagement />,
    path: AdminRoutes.PROJECT_MANAGEMENT,
  },
  {
    element: <FreelancerTypeManagement />,
    path: AdminRoutes.FREELANCER_TYPE_MANAGEMENT,
  },
];

export default adminRoutes;
