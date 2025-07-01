import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import authRoutes from "./authRoutes";
import { useEffect } from "react";
import { initializeCSRF } from "../api/api";

const router = createBrowserRouter([
  {
    path: "/",
    children: [{ index: true, element: <Home /> }, ...authRoutes],
  },
]);

export function AppRouter() {
  useEffect(() => {
    initializeCSRF();
  }, []);

  return <RouterProvider router={router} />;
}
