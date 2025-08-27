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
import { DesignServices, Code, BusinessCenter } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../../../stores/index";
import {
  fetchTopInterests,
} from "../../../../stores/performance/performanceSlice";
import LoadingPlaceholder from "../../../common/LoadingPlaceholder";

export default function ProfilePerformance() {
  const dispatch = useAppDispatch();
  const { topInterests, loading } = useAppSelector(
    (state: any) => state.performance
  );
  const theme = useTheme();

  useEffect(() => {
    dispatch(fetchTopInterests());
  }, [dispatch]);

  // Mapeamento de ícones baseado no tipo de interesse
  const getInterestIcon = (interestName: string) => {
    if (interestName.toLowerCase().includes('design')) {
      return <DesignServices />;
    } else if (interestName.toLowerCase().includes('desenvolvimento') || interestName.toLowerCase().includes('programa')) {
      return <Code />;
    } else {
      return <BusinessCenter />;
    }
  };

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
        {topInterests.map((interest: any) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={interest.id}>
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
                      {getInterestIcon(interest.name)}
                    </Avatar>
                    <Typography
                      variant="h6"
                      sx={{
                        color: "#fff",
                        fontWeight: 600,
                        fontSize: "1.125rem",
                      }}
                    >
                      {interest.name}
                    </Typography>
                  </Stack>

                  <Chip
                    label={interest.count}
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

                {/* Interest type */}
                <Stack spacing={1.5} sx={{ mb: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#D9E4F3",
                        fontSize: "0.875rem",
                        fontWeight: 300,
                      }}
                    >
                      Tipo: {interest.freelancer_type}
                    </Typography>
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
                  Ver projetos
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
