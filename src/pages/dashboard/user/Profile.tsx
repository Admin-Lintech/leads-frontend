import { useEffect, useState } from "react";
import { Box } from "@mui/material";

import DashboardLayout from "@/layouts/DashboardLayout";
import ProfileImage from "@/components/dashboard/user/profile/ProfileImage";
import PersonalData from "@/components/dashboard/user/profile/PersonalData";
import ActionButtons from "@/components/dashboard/user/profile/ActionButtons";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";

export default function Profile() {
  const { goToProfile, resetHeader } = useHeaderTabs();
  
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [handleSave, setHandleSave] = useState<(() => void) | null>(null);
  const [handleDiscard, setHandleDiscard] = useState<(() => void) | null>(null);

  const handleFormStateChange = (
    dirty: boolean,
    saving: boolean,
    saveFunction: () => void,
    discardFunction: () => void
  ) => {
    setIsFormDirty(dirty);
    setIsSaving(saving);
    setHandleSave(() => saveFunction);
    setHandleDiscard(() => discardFunction);
  };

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
          maxWidth: "var(--layout-dashboard-max-width)",
          width: "100%",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "0 10px",
        }}
      >
        <ProfileImage />
        <PersonalData onFormStateChange={handleFormStateChange} />
        <ActionButtons 
          onSave={handleSave || undefined}
          onDiscard={handleDiscard || undefined}
          isFormDirty={isFormDirty}
          isSaving={isSaving}
        />
      </Box>
    </DashboardLayout>
  );
}
