import React, { useState } from "react";
import AdminLayout from "../../components/layouts/AdminLayout";
import { useDashboard } from "../../hooks/useDashboard";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  ButtonGroup,
  Chip,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  People,
  Notifications,
  CreditCard,
} from "@mui/icons-material";

const AdminDashboard: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("Mês");
  const { stats, chartData, loading, error, fetchChartData } = useDashboard();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const statsCards = [
    {
      title: "Usuários cadastrados",
      value: stats?.total_users?.toLocaleString('pt-BR') || "0",
      icon: People,
      iconBg: "#E3F2FD",
      iconColor: "#1976D2",
    },
    {
      title: "Denúncias pendentes",
      value: stats?.pending_complaints?.toString() || "0",
      icon: Notifications,
      iconBg: "#FFF3E0",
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
      "Dia": "daily" as const,
      "Mês": "monthly" as const,
      "Ano": "yearly" as const,
    };
    await fetchChartData(periodMap[period as keyof typeof periodMap]);
  };

  const getMonthName = (monthNumber: number) => {
    const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", 
                   "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
    return months[monthNumber - 1] || monthNumber.toString();
  };

  const formatChartData = () => {
    if (!chartData || chartData.length === 0) return [];
    
    return chartData.map(item => ({
      month: selectedPeriod === "Mês" ? getMonthName(item.period) : item.period.toString(),
      value: item.value
    }));
  };

  const maxValue = Math.max(...(formatChartData().map(item => item.value) || [0]));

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
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Card
                sx={{
                  height: "100%",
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
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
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
              {!loading && !error && (
                <Box sx={{ height: 300, display: "flex", alignItems: "end", gap: 1 }}>
                  {formatChartData().map((item, index) => (
                    <Box
                      key={item.month}
                      sx={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: "100%",
                          height: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%`,
                          backgroundColor: index % 2 === 0 ? "#E3F2FD" : "#1976D2",
                          borderRadius: "4px 4px 0 0",
                          minHeight: "8px",
                          transition: "all 0.3s ease",
                          "&:hover": {
                            backgroundColor: "#1976D2",
                            transform: "scale(1.05)",
                          },
                        }}
                      />
                      <Typography variant="caption" color="text.secondary" fontSize="0.75rem">
                        {item.month}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ borderRadius: 2, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", mb: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" component="h2" color="primary" gutterBottom>
                Valores recebidos
              </Typography>
              <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                <Chip label="Últimas 24 horas" size="small" variant="outlined" />
                <Chip label="Últimos 15 dias" size="small" variant="filled" color="primary" />
                <Chip label="Últimos 30 dias" size="small" variant="outlined" />
              </Box>
              <Typography variant="h5" fontWeight="bold" color="primary">
                19 de Dez
              </Typography>
            </CardContent>
          </Card>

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
    </AdminLayout>
  );
};

export default AdminDashboard;