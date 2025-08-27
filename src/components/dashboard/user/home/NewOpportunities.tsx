import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Grid,
  Button,
  Stack,
  Avatar,
  useTheme,
} from "@mui/material";
import { LocationOn, WorkOutline } from "@mui/icons-material";
import { opportunitiesData } from "@/data/userDashboardData";
import LoadingPlaceholder from "../../../common/LoadingPlaceholder";

export default function NewOpportunities() {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          maxWidth: "var(--layout-dashboard-max-width)",
          margin: "0 auto",
          padding: "0 16px",
        }}
      >
        <LoadingPlaceholder message="Carregando oportunidades..." height={300} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: "var(--layout-dashboard-max-width)",
        margin: "0 auto",
        padding: "0 16px",
      }}
    >
      {/* Header */}
      <Typography
        variant="h5"
        component="h2"
        sx={{
          color: "var(--layout-base-color)",
          fontWeight: 800,
          mb: 1,
        }}
      >
        Novas oportunidades!
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: "var(--layout-base-color-dark)",
          fontWeight: 300,
          mb: 3,
        }}
      >
        Temos 15 novas oportunidades para você hoje!
      </Typography>

      {/* Opportunities Grid */}
      <Grid container spacing={2}>
        {opportunitiesData.map((opportunity) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={opportunity.id}>
            <Card
              sx={{
                height: "100%",
                border: "1px solid var(--layout-base-color)",
                borderRadius: 3,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: theme.shadows[8],
                },
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                {/* Header with icon and total */}
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Avatar
                      sx={{
                        bgcolor: "var(--layout-base-color-light)",
                        color: "var(--layout-base-color)",
                        width: 32,
                        height: 32,
                      }}
                    >
                      {opportunity.icon}
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "var(--layout-base-color)",
                        fontWeight: 600,
                      }}
                    >
                      {opportunity.category}
                    </Typography>
                  </Stack>

                  <Chip
                    label={opportunity.total}
                    size="small"
                    sx={{
                      bgcolor: "var(--layout-base-color-light)",
                      color: "var(--layout-base-color)",
                      fontWeight: 600,
                      minWidth: 28,
                    }}
                  />
                </Stack>

                {/* Location breakdown */}
                <Stack spacing={1.5} sx={{ mb: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Chip
                      label={opportunity.locations.local}
                      size="small"
                      sx={{
                        bgcolor: "var(--layout-base-color-light)",
                        color: "var(--layout-base-color)",
                        minWidth: 28,
                        borderRadius: 1,
                      }}
                    />
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <LocationOn
                        sx={{
                          fontSize: 16,
                          color: "var(--layout-base-color)",
                        }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          color: "var(--layout-base-color)",
                          textDecoration: "underline",
                        }}
                      >
                        Em Belém
                      </Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Chip
                      label={opportunity.locations.remote}
                      size="small"
                      sx={{
                        bgcolor: "var(--layout-base-color-light)",
                        color: "var(--layout-base-color)",
                        minWidth: 28,
                        borderRadius: 1,
                      }}
                    />
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <WorkOutline
                        sx={{
                          fontSize: 16,
                          color: "var(--layout-base-color)",
                        }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          color: "var(--layout-base-color)",
                          textDecoration: "underline",
                        }}
                      >
                        Remoto
                      </Typography>
                    </Stack>
                  </Stack>
                </Stack>

                {/* Action button */}
                <Button
                  variant="text"
                  size="small"
                  sx={{
                    color: "var(--layout-base-color)",
                    fontSize: "0.8125rem",
                    fontWeight: 400,
                    p: 0,
                    minWidth: "auto",
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "transparent",
                      textDecoration: "underline",
                    },
                  }}
                >
                  Ver todas
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
