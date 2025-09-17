import { useEffect, useState } from "react";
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
import { useAppSelector } from "@/stores";
import dayjs from "dayjs";

type FilterType = "monthly" | "yearly" | "daily";
type PeriodData = { period: string; connections: number };

const ConnectionsChart = () => {
  const theme = useTheme();

  const [activeFilter, setActiveFilter] = useState<FilterType>("monthly");
  const barColors = [
    (theme.palette as CustomPalette).blue[300],
    (theme.palette as CustomPalette).secondary.superDark,
  ];
  const [data, setData] = useState<{ [key in FilterType]: PeriodData[] }>({
    monthly: [],
    yearly: [],
    daily: [],
  });
  const [currentData, setCurrentData] = useState<PeriodData[]>([]);

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter);
  };

  const {
    all: allConnections,
    year: yearly,
    week: weekly,
  } = useAppSelector((state) => state.myConnections.stats);

  useEffect(() => {
    const monthlyData = [];
    for (const key in yearly) {
      monthlyData.push({ period: dayjs(key).format("MMM"), connections: yearly[key] });
    }

    const dailyData = [];

    for (const key in weekly) {
      dailyData.push({ period: dayjs(key).format("ddd"), connections: weekly[key] });
    }

    const yearlyData = [];

    for (const key in allConnections) {
      yearlyData.push({ period: dayjs(key).format("YYYY"), connections: allConnections[key] });
    }

    const newData = {
      monthly: monthlyData,
      yearly: yearlyData,
      daily: dailyData,
    };

    setData(newData);
  }, [allConnections, yearly, weekly]);

  useEffect(() => {
    setCurrentData(data[activeFilter]);
  }, [activeFilter, data]);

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
          <Grid size={{ xs: 12, md: 3 }}>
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

          <Grid
            size={{ xs: 12, md: 9 }}
            sx={{
              display: "flex",
              justifyContent: {
                xs: "flex-start",
                md: "flex-end",
              },
            }}
          >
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

        <Box
          sx={{
            width: { xs: "110%", md: "100%" },
            height: { xs: 220, md: 300 },
            position: { xs: "relative", md: "static" },
            left: { xs: "-16px", md: 0 },
            bottom: { xs: "-12px", md: 0 },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={currentData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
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
                {currentData.map((_, index) => (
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
