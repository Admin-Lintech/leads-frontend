import { useAppDispatch, useAppSelector } from "@/stores";
import { setActiveTab, resetHeader, HEADER_TABS, type HeaderTab } from "../stores/layout/header";

export const useHeaderTabs = () => {
  const dispatch = useAppDispatch();
  const { activeTab } = useAppSelector((state) => state.header);

  const actions = {
    setActiveTab: (tab: HeaderTab) => dispatch(setActiveTab(tab)),
    resetHeader: () => dispatch(resetHeader()),
    goToProfile: () => dispatch(setActiveTab(HEADER_TABS.PROFILE)),
    goToProjects: () => dispatch(setActiveTab(HEADER_TABS.PROJECTS)),
    goToConnections: () => dispatch(setActiveTab(HEADER_TABS.CONNECTIONS)),
    goToReports: () => dispatch(setActiveTab(HEADER_TABS.REPORTS)),
  };

  return {
    activeTab,
    ...actions,
    // Helper utilities
    isProfileActive: activeTab === HEADER_TABS.PROFILE,
    isProjectsActive: activeTab === HEADER_TABS.PROJECTS,
    isConnectionsActive: activeTab === HEADER_TABS.CONNECTIONS,
    isReportsActive: activeTab === HEADER_TABS.REPORTS,
    hasActiveTab: activeTab !== HEADER_TABS.NONE,
  };
};
