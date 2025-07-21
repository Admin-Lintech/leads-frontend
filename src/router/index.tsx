import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import authRoutes from "./authRoutes";
import dashboardRoutes from "./dashboardRoutes";
import { useEffect } from "react";
import { initializeCSRF } from "../api/api";

const router = createBrowserRouter([
  {
    path: "/",
    children: [{ index: true, element: <Home /> }, ...authRoutes, ...dashboardRoutes],
  },
]);

export function AppRouter() {
  useEffect(() => {
    initializeCSRF();
  }, []);

  return <RouterProvider router={router} />;
}
