import React, { useState } from "react";
import AdminLayout from "@/layouts/AdminLayout";
import { useDashboard } from "@/hooks/useDashboard";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  ButtonGroup,
  Chip,
  CircularProgress,
  Alert,
  Grid,
  useTheme,
} from "@mui/material";
import { People, Notifications, CreditCard } from "@mui/icons-material";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { CustomPalette } from "@/theme/palette";

const AdminDashboard: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("Mês");
  const [selectedRevenuePeriod, setSelectedRevenuePeriod] = useState("15");
  const { stats, chartData, loading, error, fetchChartData } = useDashboard();

  const theme = useTheme();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const statsCards = [
    {
      title: "Usuários cadastrados",
      value: stats?.total_users?.toLocaleString("pt-BR") || "0",
      icon: People,
      iconBg: "#E3F2FD",
      iconColor: "#1976D2",
    },
    {
      title: "Denúncias pendentes",
      value: stats?.pending_complaints?.toString() || "0",
      icon: Notifications,
      iconBg: (theme.palette as CustomPalette).primary.superLight,
      iconColor: "#F57C00",
    },
    {
      title: "Total recebido",
      value: stats?.total_revenue ? formatCurrency(stats.total_revenue) : "R$ 0,00",
      icon: CreditCard,
      iconBg: "#E8F5E8",
      iconColor: "#388E3C",
    },
  ];

  const handlePeriodChange = async (period: string) => {
    setSelectedPeriod(period);
    const periodMap = {
      Dia: "daily" as const,
      Mês: "monthly" as const,
      Ano: "yearly" as const,
    };
    await fetchChartData(periodMap[period as keyof typeof periodMap]);
  };

  const handleRevenuePeriodChange = (days: string) => {
    setSelectedRevenuePeriod(days);
    // implementar futuramente logica no backend tambem
  };

  const getMonthName = (monthNumber: number) => {
    const months = [
      "Jan",
      "Fev",
      "Mar",
      "Abr",
      "Mai",
      "Jun",
      "Jul",
      "Ago",
      "Set",
      "Out",
      "Nov",
      "Dez",
    ];
    return months[monthNumber - 1] || monthNumber.toString();
  };

  const formatChartData = () => {
    if (!chartData || chartData.length === 0) return [];

    return chartData.map((item) => ({
      month: selectedPeriod === "Mês" ? getMonthName(item.period) : item.period.toString(),
      value: item.value,
    }));
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom color="primary">
          Dashboard
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={index}
              sx={{
                display: "flex",
                minHeight: "120px", // Garante altura mínima consistente
              }}
            >
              <Card
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  p: 3,
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  border: "1px solid #f0f0f0",
                }}
              >
                <Box
                  sx={{
                    backgroundColor: card.iconBg,
                    borderRadius: "12px",
                    p: 1.5,
                    mr: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0, // Impede que o ícone encolha
                  }}
                >
                  <IconComponent sx={{ color: card.iconColor, fontSize: 32 }} />
                </Box>
                <CardContent sx={{ flex: 1, p: 0, "&:last-child": { pb: 0 } }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {card.title}
                  </Typography>
                  <Typography variant="h5" component="div" fontWeight="bold">
                    {card.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Chart Section */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ borderRadius: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <CardContent sx={{ p: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <Typography variant="h6" component="h2" color="primary">
                  Conexões adquiridas
                </Typography>
                <ButtonGroup variant="outlined" size="small">
                  {["Dia", "Mês", "Ano"].map((period) => (
                    <Button
                      key={period}
                      variant={selectedPeriod === period ? "contained" : "outlined"}
                      onClick={() => handlePeriodChange(period)}
                      sx={{
                        minWidth: 60,
                        fontSize: "0.875rem",
                        ...(selectedPeriod === period && {
                          backgroundColor: "#1976D2",
                          color: "white",
                        }),
                      }}
                    >
                      {period}
                    </Button>
                  ))}
                </ButtonGroup>
              </Box>

              {/* Loading and Error States */}
              {loading && (
                <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                  <CircularProgress />
                </Box>
              )}

              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              {/* Chart */}
              {!loading && !error && formatChartData().length > 0 && (
                <Box sx={{ height: 350, width: "100%" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={formatChartData()}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#666" }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#666" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e0e0e0",
                          borderRadius: "8px",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}
                        cursor={{ fill: "rgba(33, 150, 243, 0.1)" }}
                      />
                      <Bar dataKey="value" fill="#1976D2" radius={[4, 4, 0, 0]} name="Conexões" />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              )}

              {/* Empty State */}
              {!loading && !error && formatChartData().length === 0 && (
                <Box
                  sx={{
                    height: 350,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "text.secondary",
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Nenhum dado disponível
                  </Typography>
                  <Typography variant="body2">
                    Os dados aparecerão aqui quando houver atividade no período selecionado
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Grid container spacing={3}>
            <Grid size={12}>
              <Card sx={{ borderRadius: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" component="h2" color="primary" gutterBottom>
                    Valores recebidos
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                    <Chip
                      label="Últimos 10 dias"
                      size="small"
                      variant={selectedRevenuePeriod === "10" ? "filled" : "outlined"}
                      color={selectedRevenuePeriod === "10" ? "primary" : "default"}
                      onClick={() => handleRevenuePeriodChange("10")}
                      sx={{
                        fontSize: "0.75rem",
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor:
                            selectedRevenuePeriod === "10" ? "primary.dark" : "action.hover",
                        },
                      }}
                    />
                    <Chip
                      label="Últimos 15 dias"
                      size="small"
                      variant={selectedRevenuePeriod === "15" ? "filled" : "outlined"}
                      color={selectedRevenuePeriod === "15" ? "primary" : "default"}
                      onClick={() => handleRevenuePeriodChange("15")}
                      sx={{
                        fontSize: "0.75rem",
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor:
                            selectedRevenuePeriod === "15" ? "primary.dark" : "action.hover",
                        },
                      }}
                    />
                    <Chip
                      label="Últimos 30 dias"
                      size="small"
                      variant={selectedRevenuePeriod === "30" ? "filled" : "outlined"}
                      color={selectedRevenuePeriod === "30" ? "primary" : "default"}
                      onClick={() => handleRevenuePeriodChange("30")}
                      sx={{
                        fontSize: "0.75rem",
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor:
                            selectedRevenuePeriod === "30" ? "primary.dark" : "action.hover",
                        },
                      }}
                    />
                  </Box>
                  <Typography variant="h5" fontWeight="bold" color="primary">
                    {stats?.total_revenue ? formatCurrency(stats.total_revenue) : "R$ 0,00"}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mt: 1, display: "block" }}
                  >
                    Últimos {selectedRevenuePeriod} dias
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={12}>
              <Card sx={{ borderRadius: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" component="h2" color="primary" gutterBottom>
                    Atividades Recentes
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Nenhuma atividade recente
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </AdminLayout>
  );
};

export default AdminDashboard;
