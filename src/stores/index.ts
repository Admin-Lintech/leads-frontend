import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import { useDispatch, type TypedUseSelectorHook } from "react-redux";
import toastReducer from "./toast";
import headerReducer from "./layout/header";
import projectReducer from "./project/projectSlice";
import publishedProjectsReducer from "./publishedProjects/publishedProjectsSlice";
import projectFiltersReducer from "./projectFilters/projectFiltersSlice";
import { useSelector } from "react-redux";
import settingsReducer from "./settings";
import buyConnectionsReducer from "./freelancer/connections/buyConnections/buyConnections";
import myConnectionsReducer from "./freelancer/connections/myConnections/myConnections";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    toast: toastReducer,
    header: headerReducer,
    project: projectReducer,
    publishedProjects: publishedProjectsReducer,
    projectFilters: projectFiltersReducer,
    settings: settingsReducer,
    buyConnections: buyConnectionsReducer,
    myConnections: myConnectionsReducer,
  },
});

// Tipos para uso com TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
