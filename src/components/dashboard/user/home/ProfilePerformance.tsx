import { useEffect } from "react";
import { Box, Typography, Card, CardContent, Grid, Stack } from "@mui/material";
import { People, Leaderboard, Work } from "@mui/icons-material";
import { useAppDispatch, useAppSelector, type RootState } from "@/stores/index";
import LoadingPlaceholder from "../../../common/LoadingPlaceholder";
import NumberChip from "./NumberChip";
import { Link } from "react-router-dom";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { fetchPerformance } from "@/stores/dashboard/dashboardSlice";
import type { CustomPalette } from "@/theme/palette";

export default function ProfilePerformance() {
  const dispatch = useAppDispatch();
  const { loading, performance } = useAppSelector((state: RootState) => state.dashboard);
  const { user } = useAppSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(fetchPerformance());
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          maxWidth: "var(--layout-dashboard-max-width)",
          margin: "0 auto",
          mt: 9,
        }}
      >
        <LoadingPlaceholder message="Carregando dados de desempenho..." height={300} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: "var(--layout-dashboard-max-width)",
        margin: "0 auto",
        mt: 9,
      }}
    >
      {/* Header */}
      <Typography
        variant="h5"
        component="h2"
        sx={{
          color: (theme) => theme.palette.primary.main,
          fontWeight: 800,
          mb: 1,
        }}
      >
        Painel de Desempenho
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: (theme) => (theme.palette as CustomPalette).primary.superDark,
          fontWeight: 300,
          mb: 3,
        }}
      >
        Resumo rápido das suas atividades!
      </Typography>

      {/* Performance Cards Grid */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              height: "100%",
              bgcolor: (theme) => theme.palette.primary.main,
              color: "#fff",
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack
                justifyContent="space-between"
                direction={"row"}
                alignItems={"center"}
                mb={"1rem"}
              >
                <Grid display={"flex"} alignItems={"center"} gap={"0.5rem"}>
                  <People />
                  <Typography variant="h6">Conexões</Typography>
                </Grid>
                <NumberChip
                  value={performance.connections.used + performance.connections.remaining}
                />
              </Stack>
              <Stack direction={"row"} alignItems={"center"} gap={"0.5rem"} mb={"0.5rem"}>
                <NumberChip value={performance.connections.used} />
                <Typography variant="h6">Utilizadas</Typography>
              </Stack>
              <Stack direction={"row"} alignItems={"center"} mb={"1rem"} gap={"0.5rem"}>
                <NumberChip value={performance.connections.remaining} />
                <Typography variant="h6">Restantes</Typography>
              </Stack>
              <Link to={DashboardRoutes.BUY_CONNECTIONS} style={{ textDecoration: "none" }}>
                <Typography variant="body2" color="white">
                  Comprar mais conexões
                </Typography>
              </Link>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              height: "100%",
              bgcolor: (theme) => theme.palette.primary.main,
              color: "#fff",
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack
                justifyContent="space-between"
                direction={"row"}
                alignItems={"center"}
                mb={"1rem"}
              >
                <Grid display={"flex"} alignItems={"center"} gap={"0.5rem"}>
                  <Work />
                  <Typography variant="h6">Projetos publicados</Typography>
                </Grid>
                <NumberChip value={performance.projects.local + performance.projects.remote} />
              </Stack>
              <Stack direction={"row"} alignItems={"center"} gap={"0.5rem"} mb={"0.5rem"}>
                <NumberChip value={performance.projects.local} />
                <Typography variant="h6">{user?.state ?? "Presencial"}</Typography>
              </Stack>
              <Stack direction={"row"} alignItems={"center"} mb={"1rem"} gap={"0.5rem"}>
                <NumberChip value={performance.projects.remote} />
                <Typography variant="h6">Remoto</Typography>
              </Stack>
              <Link to={DashboardRoutes.MY_PROJECTS} style={{ textDecoration: "none" }}>
                <Typography variant="body2" color="white">
                  Ver todas as visualizações
                </Typography>
              </Link>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              height: "100%",
              bgcolor: (theme) => theme.palette.primary.main,
              color: "#fff",
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack
                justifyContent="space-between"
                direction={"row"}
                alignItems={"center"}
                mb={"1rem"}
              >
                <Grid display={"flex"} alignItems={"center"} gap={"0.5rem"}>
                  <Leaderboard />
                  <Typography variant="h6">Leads adquiridos</Typography>
                </Grid>
                <NumberChip value={performance.leads.local + performance.leads.remote} />
              </Stack>
              <Stack direction={"row"} alignItems={"center"} gap={"0.5rem"} mb={"0.5rem"}>
                <NumberChip value={performance.leads.local} />
                <Typography variant="h6">{user?.state ?? "Presencial"}</Typography>
              </Stack>
              <Stack direction={"row"} alignItems={"center"} mb={"1rem"} gap={"0.5rem"}>
                <NumberChip value={performance.leads.remote} />
                <Typography variant="h6">Remoto</Typography>
              </Stack>
              <Link to={DashboardRoutes.CONNECTIONS} style={{ textDecoration: "none" }}>
                <Typography variant="body2" color="white">
                  Ver todos os leads
                </Typography>
              </Link>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
