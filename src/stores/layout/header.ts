import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export const HEADER_TABS = {
  PROFILE: 0,
  PROJECTS: 1,
  CONNECTIONS: 2,
  REPORTS: 3,
  NONE: -1,
} as const;

export type HeaderTab = (typeof HEADER_TABS)[keyof typeof HEADER_TABS];

export interface HeaderState {
  activeTab: HeaderTab;
}

const initialState: HeaderState = {
  activeTab: HEADER_TABS.NONE,
};

export const headerSlice = createSlice({
  name: "header",
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<HeaderTab>) => {
      state.activeTab = action.payload;
    },
    resetHeader: (state) => {
      state.activeTab = HEADER_TABS.NONE;
    },
  },
});

export const { setActiveTab, resetHeader } = headerSlice.actions;
export default headerSlice.reducer;
