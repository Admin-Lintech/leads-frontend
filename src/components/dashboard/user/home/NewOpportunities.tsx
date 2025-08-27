import { useEffect } from "react";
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
import { useAppSelector, useAppDispatch } from "@/stores";
import { getUserOpportunities } from "@/stores/project/projectAction";
import LoadingPlaceholder from "../../../common/LoadingPlaceholder";

export default function NewOpportunities() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { jobs, jobsLoading, jobsError } = useAppSelector((state) => state.project);

  useEffect(() => {
    if (user) {
      console.log('Buscando oportunidades para usuário:', user.name, 'skills:', user.skills, 'state:', user.state);
      dispatch(getUserOpportunities({
        skills: user.skills || [],
        state: user.state
      }));
    } else {
      console.log('Usuário não logado, não buscando oportunidades');
    }
  }, [user, dispatch]);

  if (jobsLoading) {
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
  if (jobsError || !jobs || jobs.length === 0) {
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
          {jobsError ? "Erro ao carregar oportunidades" : "Nenhuma oportunidade encontrada no momento"}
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
        Temos {jobs.length} novas oportunidades para você hoje!
      </Typography>

      {/* Opportunities Grid */}
      <Grid container spacing={2}>
        {jobs.slice(0, 6).map((job) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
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
                      <WorkOutline />
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "var(--layout-base-color)",
                        fontWeight: 600,
                      }}
                    >
                      {job.freelancer_type?.name || "Projeto"}
                    </Typography>
                  </Stack>

                  <Chip
                    label={`R$ ${job.budget}`}
                    size="small"
                    sx={{
                      bgcolor: "var(--layout-base-color-light)",
                      color: "var(--layout-base-color)",
                      fontWeight: 600,
                      minWidth: 28,
                    }}
                  />
                </Stack>

                {/* Job details */}
                <Stack spacing={1.5} sx={{ mb: 2 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "var(--layout-base-color)",
                      fontWeight: 500,
                    }}
                  >
                    {job.title}
                  </Typography>
                  
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      {job.is_digital ? (
                        <>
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
                        </>
                      ) : (
                        <>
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
                            {job.user?.state ? `Em ${job.user.state}` : "Local"}
                          </Typography>
                        </>
                      )}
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
                  Ver detalhes
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
