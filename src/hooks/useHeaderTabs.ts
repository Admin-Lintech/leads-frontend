import { useAppDispatch, useAppSelector } from "@/stores";
import { setActiveTab, resetHeader, HEADER_TABS, type HeaderTab } from "../stores/layout/header";
import { useCallback } from "react";

export const useHeaderTabs = () => {
  const dispatch = useAppDispatch();
  const { activeTab } = useAppSelector((state) => state.header);

  const setActiveTabCallback = useCallback((tab: HeaderTab) => dispatch(setActiveTab(tab)), [dispatch]);
  const resetHeaderCallback = useCallback(() => dispatch(resetHeader()), [dispatch]);
  const goToProfile = useCallback(() => dispatch(setActiveTab(HEADER_TABS.PROFILE)), [dispatch]);
  const goToProjects = useCallback(() => dispatch(setActiveTab(HEADER_TABS.PROJECTS)), [dispatch]);
  const goToConnections = useCallback(() => dispatch(setActiveTab(HEADER_TABS.CONNECTIONS)), [dispatch]);
  const goToReports = useCallback(() => dispatch(setActiveTab(HEADER_TABS.REPORTS)), [dispatch]);

  return {
    activeTab,
    setActiveTab: setActiveTabCallback,
    resetHeader: resetHeaderCallback,
    goToProfile,
    goToProjects,
    goToConnections,
    goToReports,
    // Helper utilities
    isProfileActive: activeTab === HEADER_TABS.PROFILE,
    isProjectsActive: activeTab === HEADER_TABS.PROJECTS,
    isConnectionsActive: activeTab === HEADER_TABS.CONNECTIONS,
    isReportsActive: activeTab === HEADER_TABS.REPORTS,
    hasActiveTab: activeTab !== HEADER_TABS.NONE,
  };
};
