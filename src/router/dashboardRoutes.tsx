import type { RouteObject } from "react-router-dom";
import Perfil from "../pages/dashboard/user/Pefil";
import HomePerfil from "../pages/dashboard/user/HomePerfil";
import Conexoes from "../pages/dashboard/user/Conexoes";

export enum AuthRoutes {
  PERFIL = "/dashboard/perfil",
  HOMEPERFIL = "/dashboard/home",
  CONEXOES = "/dashboard/conexoes",
}

const authRoutes: RouteObject[] = [
  {
    element: <Perfil />,
    path: AuthRoutes.PERFIL,
  },
  {
    element: <HomePerfil />,
    path: AuthRoutes.HOMEPERFIL,
  },
  {
    element: <Conexoes />,
    path: AuthRoutes.CONEXOES,
  },
];

export default authRoutes;
