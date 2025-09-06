import { useState, useEffect } from "react";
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
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <LoadingPlaceholder message="Carregando gráficos..." height={300} />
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
          <BarChart data={typesData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" stroke="#0F6B9A" />
            <YAxis stroke="#0F6B9A" />
            <Tooltip />
            <Bar dataKey="publicados" fill="#1588BE" radius={[5, 5, 0, 0]} />
            <Bar dataKey="conectados" fill="#63B934" radius={[5, 5, 0, 0]} />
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
                  color: "#666",
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  padding: 2,
                  borderRadius: 1,
                }}
              >
                <Box>
                  <Typography variant="body1">Nenhum dado de cidades disponível</Typography>
                  <Typography variant="body2" sx={{ mt: 1, color: "#999" }}>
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
          <BarChart data={citiesData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="cidade" stroke="#0F6B9A" />
            <YAxis stroke="#0F6B9A" />
            <Tooltip />
            <Bar dataKey="quantidade" fill="#1588BE" radius={[5, 5, 0, 0]} />
          </BarChart>
        );

      case "connections":
        if (!connectionsByPeriod.length) return <Typography>Carregando dados...</Typography>;
        return (
          <BarChart data={connectionsByPeriod}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="periodo" stroke="#0F6B9A" />
            <YAxis stroke="#0F6B9A" />
            <Tooltip />
            <Bar dataKey="conexoes" fill="#63B934" radius={[5, 5, 0, 0]} />
          </BarChart>
        );

      default:
        return <Typography>Selecione um gráfico</Typography>;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 10 }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{
          color: "var(--layout-base-color-dark)",
          fontWeight: 200,
          mb: 3,
          textAlign: "center",
        }}
      >
        Resumo rápido das suas atividades!
      </Typography>

      <Paper
        elevation={1}
        sx={{
          p: 3,
          border: "1px solid #dfe3e8",
          borderRadius: 2,
        }}
      >
        <Typography
          variant="h6"
          component="h3"
          sx={{
            color: "#0F6B9A",
            mb: 2,
          }}
        >
          Resumo
        </Typography>

        <Box sx={{ mb: 3 }}>
          <ButtonGroup variant="outlined" size="medium">
            <Button
              variant={activeChart === "types" ? "contained" : "outlined"}
              onClick={() => handleChartChange("types")}
              sx={{
                backgroundColor: activeChart === "types" ? "#1588BE" : "#f0f4f8",
                color: activeChart === "types" ? "#fff" : "#1588BE",
                borderColor: "#1588BE",
                "&:hover": {
                  backgroundColor: activeChart === "types" ? "#1588BE" : "#e8f0fe",
                },
              }}
            >
              Físico/Remoto
            </Button>
            <Button
              variant={activeChart === "cities" ? "contained" : "outlined"}
              onClick={() => handleChartChange("cities")}
              sx={{
                backgroundColor: activeChart === "cities" ? "#1588BE" : "#f0f4f8",
                color: activeChart === "cities" ? "#fff" : "#1588BE",
                borderColor: "#1588BE",
                "&:hover": {
                  backgroundColor: activeChart === "cities" ? "#1588BE" : "#e8f0fe",
                },
              }}
            >
              Cidades
            </Button>
            <Button
              variant={activeChart === "connections" ? "contained" : "outlined"}
              onClick={() => handleChartChange("connections")}
              sx={{
                backgroundColor: activeChart === "connections" ? "#1588BE" : "#f0f4f8",
                color: activeChart === "connections" ? "#fff" : "#1588BE",
                borderColor: "#1588BE",
                "&:hover": {
                  backgroundColor: activeChart === "connections" ? "#1588BE" : "#e8f0fe",
                },
              }}
            >
              Conexões do mês
            </Button>
          </ButtonGroup>
        </Box>

        <Box sx={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </Box>
      </Paper>
    </Container>
  );
};

export default HomeChart;
