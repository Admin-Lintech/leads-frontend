import DashboardLayout from "@/layouts/DashboardLayout";
import ProfileImage from "@/components/dashboard/user/profile/ProfileImage";
import PersonalData from "@/components/dashboard/user/profile/PersonalData";
import Services from "@/components/dashboard/user/profile/Services";
import ActionButtons from "@/components/dashboard/user/profile/ActionButtons";
import { useEffect } from "react";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";

export default function Profile() {
  const { goToProfile, resetHeader } = useHeaderTabs();

  useEffect(() => {
    goToProfile();
    return () => {
      resetHeader();
    };
  }, []);

  return (
    <DashboardLayout>
      <ProfileImage />
      <PersonalData />
      <Services />
      <ActionButtons />
    </DashboardLayout>
  );
}
