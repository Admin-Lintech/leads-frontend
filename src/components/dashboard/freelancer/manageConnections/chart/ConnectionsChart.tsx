import { useState } from "react";
import { Box, Typography, Paper, Grid, useTheme } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ConnectionChartButton } from "./styles";
import type { CustomPalette } from "@/theme/palette";

// Dados mockados para demonstração
const monthlyData = [
  { period: "Jan", connections: 15 },
  { period: "Fev", connections: 23 },
  { period: "Mar", connections: 18 },
  { period: "Abr", connections: 32 },
  { period: "Mai", connections: 27 },
  { period: "Jun", connections: 19 },
  { period: "Jul", connections: 25 },
  { period: "Ago", connections: 0 },
  { period: "Set", connections: 0 },
  { period: "Out", connections: 0 },
  { period: "Nov", connections: 0 },
  { period: "Dez", connections: 0 },
];

const yearlyData = [
  { period: "2022", connections: 120 },
  { period: "2023", connections: 185 },
  { period: "2024", connections: 240 },
  { period: "2025", connections: 159 },
];

const dailyData = [
  { period: "01", connections: 3 },
  { period: "05", connections: 7 },
  { period: "10", connections: 2 },
  { period: "15", connections: 5 },
  { period: "20", connections: 8 },
  { period: "25", connections: 4 },
  { period: "30", connections: 6 },
];

type FilterType = "monthly" | "yearly" | "daily";

const ConnectionsChart = () => {
  const theme = useTheme();

  const [activeFilter, setActiveFilter] = useState<FilterType>("monthly");
  const barColors = [
    (theme.palette as CustomPalette).blue[300],
    (theme.palette as CustomPalette).primary.superDark,
  ];

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
  };

  const getCurrentData = () => {
    switch (activeFilter) {
      case "yearly":
        return yearlyData;
      case "daily":
        return dailyData;
      default:
        return monthlyData;
    }
  };

  const data = getCurrentData();

  return (
    <Box sx={{ mb: 4 }}>
      <Paper
        elevation={1}
        sx={{
          p: 3,
          border: "1px solid #dfe3e8",
          borderRadius: 2,
        }}
      >
        <Grid
          container
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Grid size={3}>
            <Typography
              variant="h6"
              component="h4"
              sx={{
                color: "#003366",
                mb: 2,
              }}
            >
              Fluxo de conexões
            </Typography>
          </Grid>

          <Grid size={9} sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Box sx={{ mb: 3, gap: 1, display: "flex" }}>
              <ConnectionChartButton
                variant={activeFilter === "daily" ? "contained" : "outlined"}
                onClick={() => handleFilterChange("daily")}
                active={activeFilter === "daily"}
              >
                Dia
              </ConnectionChartButton>
              <ConnectionChartButton
                variant={activeFilter === "monthly" ? "contained" : "outlined"}
                active={activeFilter === "monthly"}
                onClick={() => handleFilterChange("monthly")}
              >
                Mês
              </ConnectionChartButton>
              <ConnectionChartButton
                variant={activeFilter === "yearly" ? "contained" : "outlined"}
                onClick={() => handleFilterChange("yearly")}
                active={activeFilter === "yearly"}
              >
                Ano
              </ConnectionChartButton>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="period"
                stroke={theme.palette.primary.main}
                fontSize={12}
                tickLine={false}
                dy={5}
              />
              <YAxis
                stroke={theme.palette.primary.main}
                fontSize={12}
                domain={[0, "dataMax + 2"]}
                tickLine={false}
                dx={-5}
              />
              <Tooltip
                formatter={(value) => [value, "Conexões"]}
                labelFormatter={(label) => {
                  switch (activeFilter) {
                    case "yearly":
                      return `Ano: ${label}`;
                    case "daily":
                      return `Dia: ${label}`;
                    default:
                      return `Mês: ${label}`;
                  }
                }}
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  color: theme.palette.primary.main,
                }}
                itemStyle={{ color: theme.palette.primary.main }}
              />
              <Bar dataKey="connections" radius={[5, 5, 0, 0]}>
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={barColors[index % 2]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Paper>
    </Box>
  );
};

export default ConnectionsChart;
