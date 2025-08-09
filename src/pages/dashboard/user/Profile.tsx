import { useEffect } from "react";
import { Box } from "@mui/material";

import DashboardLayout from "@/layouts/DashboardLayout";
import ProfileImage from "@/components/dashboard/user/profile/ProfileImage";
import PersonalData from "@/components/dashboard/user/profile/PersonalData";
import Services from "@/components/dashboard/user/profile/Services";
import ActionButtons from "@/components/dashboard/user/profile/ActionButtons";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";

import { useAppSelector } from "../../../stores";

export default function Profile() {
  const { goToProfile, resetHeader } = useHeaderTabs();
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    goToProfile();

    return () => {
      resetHeader();
    };
  }, []);

  return (
    <DashboardLayout>
      <Box
        sx={{
          width: "var(--layout-dashboard-max-width)",
          margin: "0 auto",
        }}
      >
        <ProfileImage />
        <PersonalData />
        <Services />
        <ActionButtons />
      </Box>
    </DashboardLayout>
  );
}
