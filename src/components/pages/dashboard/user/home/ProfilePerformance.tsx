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
import { performanceData } from "@/data/userDashboardData";

export default function ProfilePerformance() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        maxWidth: "var(--layout-dashboard-max-width)",
        margin: "0 auto",
        mt: 9, // equivalent to margin-top: 70px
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
        Painel de Desempenho
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: "var(--layout-base-color-dark)",
          fontWeight: 300,
          mb: 3,
        }}
      >
        Resumo rápido das suas atividades!
      </Typography>

      {/* Performance Cards Grid */}
      <Grid container spacing={2}>
        {performanceData.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
            <Card
              sx={{
                height: "100%",
                bgcolor: "var(--layout-base-color)",
                color: "#fff",
                borderRadius: 3,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: theme.shadows[12],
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
                        bgcolor: "transparent",
                        color: "#fff",
                        width: 24,
                        height: 24,
                      }}
                    >
                      {item.icon}
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#fff",
                        fontWeight: 600,
                        fontSize: "1.125rem",
                      }}
                    >
                      {item.category}
                    </Typography>
                  </Stack>

                  <Chip
                    label={item.total}
                    size="small"
                    sx={{
                      bgcolor: "#D9E4F3",
                      color: "var(--layout-base-color)",
                      fontWeight: 600,
                      minWidth: 28,
                      height: 22,
                      fontSize: "0.75rem",
                      borderRadius: "3px",
                    }}
                  />
                </Stack>

                {/* Location breakdown */}
                <Stack spacing={1.5} sx={{ mb: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Chip
                      label={item.locations.local}
                      size="small"
                      sx={{
                        bgcolor: "#D9E4F3",
                        color: "var(--layout-base-color)",
                        minWidth: 28,
                        height: 22,
                        fontSize: "0.75rem",
                        borderRadius: "3px",
                      }}
                    />
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <LocationOn sx={{ fontSize: 16, color: "#D9E4F3" }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#D9E4F3",
                          fontSize: "0.875rem",
                          fontWeight: 300,
                          textDecoration: "underline",
                        }}
                      >
                        Em Belém
                      </Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Chip
                      label={item.locations.remote}
                      size="small"
                      sx={{
                        bgcolor: "#D9E4F3",
                        color: "var(--layout-base-color)",
                        minWidth: 28,
                        height: 22,
                        fontSize: "0.75rem",
                        borderRadius: "3px",
                      }}
                    />
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <WorkOutline sx={{ fontSize: 16, color: "#D9E4F3" }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#D9E4F3",
                          fontSize: "0.875rem",
                          fontWeight: 300,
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
                    color: "#D9E4F3",
                    fontSize: "0.8125rem",
                    fontWeight: 300,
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
