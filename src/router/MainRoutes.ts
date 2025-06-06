const MainRoutes = {
  path: "/",
  meta: {
    requiresAuth: true,
  },
  component: () => import("@/layouts/full/FullLayout.vue"),
  children: [
    {
      name: "landing",
      path: "/",
      redirect: "/dashboard",
    },
    {
      name: "dashboard",
      path: "/dashboard",
      component: () => import("@/views/dashboards/MainDashboard.vue"),
    },
  ],
};

export default MainRoutes;
