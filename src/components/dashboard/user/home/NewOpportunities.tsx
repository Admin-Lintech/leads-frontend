import { useEffect } from "react";
import { Box, Typography, Card, CardContent, Grid, Stack } from "@mui/material";
import { People } from "@mui/icons-material";
import { useAppSelector, useAppDispatch } from "@/stores";
import LoadingPlaceholder from "../../../common/LoadingPlaceholder";
import { fetchOpportunities } from "@/stores/dashboard/dashboardSlice";
import NumberChip from "./NumberChip";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import type { CustomPalette } from "@/theme/palette";

export default function NewOpportunities() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const { jobs, totalCount } = useAppSelector((state) => state.dashboard.opportunities);
  const { loading, error } = useAppSelector((state) => state.dashboard);
  const freelancerTypes = useAppSelector((state) => state.project.freelancerTypes);

  useEffect(() => {
    dispatch(fetchOpportunities());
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

  // Se não há jobs ou erro, mostrar mensagem
  if (error || !jobs || jobs.length === 0) {
    return (
      <Box
        sx={{
          maxWidth: "var(--layout-dashboard-max-width)",
          margin: "0 auto",
          padding: "0 16px",
        }}
      >
        <Typography
          variant="h5"
          component="h2"
          sx={{
            color: (theme) => (theme.palette as CustomPalette).primary.main,
            fontWeight: 800,
            mb: 1,
          }}
        >
          Novas oportunidades!
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: (theme) => (theme.palette as CustomPalette).primary.superDark,
            fontWeight: 300,
            mb: 3,
          }}
        >
          {error ? "Erro ao carregar oportunidades" : "Nenhuma oportunidade encontrada no momento"}
        </Typography>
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
          color: (theme) => (theme.palette as CustomPalette).primary.main,
          fontWeight: 800,
          mb: 1,
        }}
      >
        Novas oportunidades!
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: (theme) => (theme.palette as CustomPalette).primary.superDark,
          fontWeight: 300,
          mb: 3,
        }}
      >
        Temos {totalCount} novas oportunidades para você hoje!
      </Typography>

      {/* Opportunities Grid */}
      <Grid container spacing={2}>
        {jobs.slice(0, 6).map((job) => {
          const category = freelancerTypes.find((type) => type.name === job.name);
          const categoryId = category?.id;
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.name}>
              <Card
                sx={{
                  height: "100%",
                  // bgcolor: (theme) => theme.palette.blue[200],
                  color: (theme) => theme.palette.primary.main,
                  borderRadius: 3,
                  border: (theme) => `1px solid ${theme.palette.primary.main}`,
                }}
                elevation={0}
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
                      <Typography variant="h6">{job.name}</Typography>
                    </Grid>
                    <NumberChip value={job.localJobs + job.remoteJobs} />
                  </Stack>
                  <Stack direction={"row"} alignItems={"center"} gap={"0.5rem"} mb={"0.5rem"}>
                    <NumberChip value={job.localJobs} />
                    <Typography variant="h6">{user?.state ? user.state : "Presencial"}</Typography>
                  </Stack>
                  <Stack direction={"row"} alignItems={"center"} mb={"1rem"} gap={"0.5rem"}>
                    <NumberChip value={job.remoteJobs} />
                    <Typography variant="h6">Remoto</Typography>
                  </Stack>
                  <Typography
                    variant="body2"
                    color="primary.main"
                    sx={{ cursor: "pointer" }}
                    onClick={() =>
                      navigate(DashboardRoutes.PUBLISHED_PROJECTS, {
                        state: {
                          searchKeywords: job.name,
                          categories: categoryId ? [categoryId] : [],
                        },
                      })
                    }
                  >
                    Ver todos
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
