import { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import { Box, Typography, Paper, Button, ButtonGroup, Container } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAppDispatch, useAppSelector } from "../../../../stores/index";
import {
  fetchJobTypes,
  fetchTopCities,
  fetchConnectionsByPeriod,
} from "../../../../stores/dashboard/dashboardSlice";
import LoadingPlaceholder from "../../../common/LoadingPlaceholder";

const HomeChart = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { jobTypes, topCities, connectionsByPeriod, loading } = useAppSelector(
    (state: any) => state.dashboard
  );

  const [activeChart, setActiveChart] = useState<string>("types");

  useEffect(() => {
    dispatch(fetchJobTypes());
    dispatch(fetchTopCities());
    dispatch(fetchConnectionsByPeriod());
  }, [dispatch]);

  if (loading) {
    return (
      <Container
        maxWidth="lg"
        sx={{
          mt: { xs: 5, md: 10 },
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <LoadingPlaceholder message="Carregando gráficos..." height={250} />
      </Container>
    );
  }

  const handleChartChange = (chart: string) => {
    setActiveChart(chart);
  };

  const renderChart = () => {
    switch (activeChart) {
      case "types":
        if (!jobTypes) return <Typography>Carregando dados...</Typography>;
        const typesData = [
          {
            name: "Físico",
            publicados: jobTypes.fisico.publicados,
            conectados: jobTypes.fisico.conectados,
          },
          {
            name: "Remoto",
            publicados: jobTypes.remoto.publicados,
            conectados: jobTypes.remoto.conectados,
          },
        ];
        return (
          <BarChart data={typesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" stroke={theme.palette.secondary.dark} fontSize={12} />
            <YAxis stroke={theme.palette.secondary.dark} fontSize={12} />
            <Tooltip />
            <Bar dataKey="publicados" fill={theme.palette.primary.main} radius={[5, 5, 0, 0]} />
            <Bar dataKey="conectados" fill={theme.palette.secondary.main} radius={[5, 5, 0, 0]} />
          </BarChart>
        );

      case "cities":
        if (!topCities || !Array.isArray(topCities) || topCities.length === 0) {
          return (
            <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  textAlign: "center",
                  color: theme.palette.text.secondary,
                  backgroundColor: theme.palette.background.paper,
                  padding: 2,
                  borderRadius: 1,
                }}
              >
                <Box>
                  <Typography variant="body1">Nenhum dado de cidades disponível</Typography>
                  <Typography variant="body2" sx={{ mt: 1, color: theme.palette.text.disabled }}>
                    Os dados aparecerão aqui quando houver atividade
                  </Typography>
                </Box>
              </Box>
            </Box>
          );
        }

        const citiesData = topCities.map((city) => ({
          cidade: city.cidade || city.name || "Desconhecido",
          quantidade: city.quantidade || city.count || 0,
        }));

        return (
          <BarChart data={citiesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="cidade" stroke={theme.palette.secondary.dark} fontSize={12} />
            <YAxis stroke={theme.palette.secondary.dark} fontSize={12} />
            <Tooltip />
            <Bar dataKey="quantidade" fill={theme.palette.primary.main} radius={[5, 5, 0, 0]} />
          </BarChart>
        );

      case "connections":
        if (!connectionsByPeriod.length) return <Typography>Carregando dados...</Typography>;
        return (
          <BarChart data={connectionsByPeriod} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="periodo" stroke={theme.palette.secondary.dark} fontSize={12} />
            <YAxis stroke={theme.palette.secondary.dark} fontSize={12} />
            <Tooltip />
            <Bar dataKey="conexoes" fill={theme.palette.secondary.main} radius={[5, 5, 0, 0]} />
          </BarChart>
        );

      default:
        return <Typography>Selecione um gráfico</Typography>;
    }
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        mt: { xs: 5, md: 10 },
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Typography
        variant="h5"
        component="h2"
        sx={{
          color: theme.palette.secondary.dark,
          fontWeight: 200,
          mb: 3,
          textAlign: "center",
          fontSize: { xs: "1.5rem", md: "2rem" },
        }}
      >
        Resumo rápido das suas atividades!
      </Typography>

      <Paper
        elevation={3}
        sx={{
          p: { xs: 2, md: 3 },
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 3,
          boxShadow: { xs: theme.shadows[1], md: theme.shadows[3] },
        }}
      >
        <Typography
          variant="h6"
          component="h3"
          sx={{
            color: theme.palette.secondary.dark,
            mb: 2,
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Resumo
        </Typography>

        <Box sx={{ mb: 3 }}>
          <ButtonGroup
            variant="outlined"
            size="medium"
            sx={{
              flexDirection: { xs: "column", sm: "row" },
              width: { xs: "100%", sm: "auto" },
              borderRadius: { xs: 2, sm: 3 },
              boxShadow: "none",
              overflow: { xs: "hidden", sm: "visible" },
              border: { xs: `1px solid ${theme.palette.primary.main}`, sm: undefined },
              // Mobile: botões sem borda/borderRadius
              "& .MuiButton-root": {
                fontSize: { xs: "0.8rem", md: "0.875rem" },
                px: { xs: 1, md: 2 },
                py: { xs: 1, md: 1.5 },
                borderRadius: { xs: 0, sm: undefined },
                boxShadow: "none",
                transition: "background-color 0.2s",
                border: { xs: "none", sm: undefined },
              },
              // Desktop: restaurar quinas do primeiro e último botão
              "& .MuiButton-root:first-of-type": {
                borderTopLeftRadius: { sm: 12 },
                borderBottomLeftRadius: { sm: 12 },
              },
              "& .MuiButton-root:last-of-type": {
                borderTopRightRadius: { sm: 12 },
                borderBottomRightRadius: { sm: 12 },
              },
            }}
          >
            <Button
              variant={activeChart === "types" ? "contained" : "outlined"}
              onClick={() => handleChartChange("types")}
              sx={{
                backgroundColor:
                  activeChart === "types"
                    ? theme.palette.primary.main
                    : theme.palette.background.default,
                color:
                  activeChart === "types"
                    ? theme.palette.primary.contrastText
                    : theme.palette.primary.main,
                borderColor: theme.palette.primary.main,
                "&:hover": {
                  backgroundColor:
                    activeChart === "types"
                      ? theme.palette.primary.main
                      : theme.palette.action.hover,
                },
                flex: { xs: 1, sm: "none" },
              }}
            >
              Físico/Remoto
            </Button>
            <Button
              variant={activeChart === "cities" ? "contained" : "outlined"}
              onClick={() => handleChartChange("cities")}
              sx={{
                backgroundColor:
                  activeChart === "cities"
                    ? theme.palette.primary.main
                    : theme.palette.background.default,
                color:
                  activeChart === "cities"
                    ? theme.palette.primary.contrastText
                    : theme.palette.primary.main,
                borderColor: theme.palette.primary.main,
                "&:hover": {
                  backgroundColor:
                    activeChart === "cities"
                      ? theme.palette.primary.main
                      : theme.palette.action.hover,
                },
                flex: { xs: 1, sm: "none" },
              }}
            >
              Cidades
            </Button>
            <Button
              variant={activeChart === "connections" ? "contained" : "outlined"}
              onClick={() => handleChartChange("connections")}
              sx={{
                backgroundColor:
                  activeChart === "connections"
                    ? theme.palette.primary.main
                    : theme.palette.background.default,
                color:
                  activeChart === "connections"
                    ? theme.palette.primary.contrastText
                    : theme.palette.primary.main,
                borderColor: theme.palette.primary.main,
                "&:hover": {
                  backgroundColor:
                    activeChart === "connections"
                      ? theme.palette.primary.main
                      : theme.palette.action.hover,
                },
                flex: { xs: 1, sm: "none" },
              }}
            >
              Conexões do mês
            </Button>
          </ButtonGroup>
        </Box>

        <Box
          sx={{
            width: { xs: "120%", md: "100%" },
            height: { xs: 220, md: 300 },
            position: { xs: "relative", md: "static" },
            left: { xs: "-46px", md: 0 },
            bottom: { xs: "-12px", md: 0 },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </Box>
      </Paper>
    </Container>
  );
};

export default HomeChart;
