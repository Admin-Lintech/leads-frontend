import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import { useDispatch, type TypedUseSelectorHook } from "react-redux";
import toastReducer from "./toast";
import headerReducer from "./layout/header";
import { useSelector } from "react-redux";
import settingsReducer from "./settings";
import buyConnectionsReducer from "./freelancer/connections/buyConnections/buyConnections";
import myConnectionsReducer from "./freelancer/connections/myConnections/myConnections";
import statesReducer from "./state";
import projectReducer from "../stores/project/projectSlice";
import complaintReducer from "./complaint/complaintSlice";
import notificationReducer from "./notification/notificationSlice";
import performanceReducer from "./dashboard/dashboardSlice";
import reportModalReducer from "./modal/reportModalSlice";
import adminReducer from "./admin/adminSlice";
import freelancerTypeReducer from "./freelancerType/freelancerTypeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    toast: toastReducer,
    header: headerReducer,
    project: projectReducer,
    settings: settingsReducer,
    buyConnections: buyConnectionsReducer,
    myConnections: myConnectionsReducer,
    states: statesReducer,
    complaint: complaintReducer,
    notifications: notificationReducer,
    dashboard: performanceReducer,
    reportModal: reportModalReducer,
    freelancerType: freelancerTypeReducer,
  },
});

// Tipos para uso com TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
