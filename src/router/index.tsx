import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import authRoutes from "./authRoutes";

const router = createBrowserRouter([
  {
    path: "/",
    children: [{ index: true, element: <Home /> }, ...authRoutes],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
