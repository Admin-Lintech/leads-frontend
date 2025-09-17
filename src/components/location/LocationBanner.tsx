import React from "react";
import { Alert, AlertTitle, Button, Box, useTheme } from "@mui/material";
import { LocationOff, Settings } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import type { CustomPalette } from "@/theme/palette";

const LocationBanner: React.FC = () => {
  const navigate = useNavigate();

  const handleGoToProfile = () => {
    navigate(DashboardRoutes.PROFILE);
  };

  const theme = useTheme();
  const palette = theme.palette.primary as CustomPalette["primary"];

  return (
    <Alert
      severity="warning"
      icon={
        <LocationOff
          sx={{
            position: { xs: "absolute", md: "relative" },
            right: { xs: 16, md: 0 },
            top: { xs: 25, md: 0 },
          }}
        />
      }
      sx={{
        mb: 3,
        borderRadius: "12px",
        backgroundColor: palette.superLight,
        borderColor: palette.light,
        "& .MuiAlert-message": {
          flex: 1,
        },
        display: {
          xs: "block",
          md: "flex",
        },
        position: "relative",
      }}
      action={
        <Button
          size="small"
          startIcon={<Settings />}
          onClick={handleGoToProfile}
          sx={{
            color: palette.darkActive,
            textTransform: "none",
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "rgba(245, 124, 0, 0.04)",
            },
            width: { xs: "100%", md: "auto" },
          }}
        >
          Completar Perfil
        </Button>
      }
    >
      <AlertTitle sx={{ fontWeight: 600, color: palette.superDark }}>
        Melhore sua busca por projetos
      </AlertTitle>
      <Box sx={{ color: palette.dark }}>
        Complete seu CEP no perfil para ver os projetos ordenados por proximidade. Projetos mais
        próximos aparecerão primeiro!
      </Box>
    </Alert>
  );
};

export default LocationBanner;
