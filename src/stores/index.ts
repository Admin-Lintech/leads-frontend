import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import { useDispatch, type TypedUseSelectorHook } from "react-redux";
import toastReducer from "./toast";
import headerReducer from "./layout/header";
import projectReducer from "./project/projectSlice";
import publishedProjectsReducer from "./publishedProjects/publishedProjectsSlice";
import { useSelector } from "react-redux";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    toast: toastReducer,
    header: headerReducer,
    project: projectReducer,
    publishedProjects: publishedProjectsReducer,
  },
});

// Tipos para uso com TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
