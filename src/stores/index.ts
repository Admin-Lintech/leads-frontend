import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import { useDispatch, type TypedUseSelectorHook } from "react-redux";
import toastReducer from "./toast";
import headerReducer from "./layout/header";
import { useSelector } from "react-redux";
import settingsReducer from "./settings";
import buyConnectionsReducer from "./freelancer/connections/buyConnections";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    toast: toastReducer,
    header: headerReducer,
    settings: settingsReducer,
    buyConnections: buyConnectionsReducer,
  },
});

// Tipos para uso com TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
