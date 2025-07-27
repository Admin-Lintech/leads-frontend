import { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

import DashboardLayout from "@/layouts/DashboardLayout";
import ProfileImage from "@/components/dashboard/user/profile/ProfileImage";
import PersonalData from "@/components/dashboard/user/profile/PersonalData";
import Services from "@/components/dashboard/user/profile/Services";
import ActionButtons from "@/components/dashboard/user/profile/ActionButtons";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";

import { fetchUser } from "../../../stores/auth/authActions"; // ajuste o caminho conforme necessário
import { useAppDispatch } from "../../../stores";

export default function Profile() {
  const { goToProfile, resetHeader } = useHeaderTabs();
  const dispatch = useAppDispatch();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    goToProfile();

    dispatch(fetchUser())
      .unwrap()
      .then((data) => setUser(data))
      .catch((err) => {
        console.error("Erro ao buscar usuário:", err);
        setUser(null);
      })
      .finally(() => setLoading(false));

    return () => {
      resetHeader();
    };
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <Box
          height="70vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <CircularProgress />
        </Box>
      </DashboardLayout>
    );
  }

  if (!user) {
    return (
      <DashboardLayout>
        <Box p={4}>
          <Typography variant="h6" color="error">
            Erro ao carregar dados do usuário.
          </Typography>
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Box
        sx={{
          width: "var(--layout-dashboard-max-width)",
          margin: "0 auto",
        }}
      >
        <ProfileImage user={user} />
        <PersonalData user={user} />
        <Services user={user} />
        <ActionButtons user={user} />
      </Box>
    </DashboardLayout>
  );
}
