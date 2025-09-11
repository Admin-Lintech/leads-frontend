import React from "react";
import AdminLayout from "../../components/layouts/AdminLayout";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";
import {
  People,
  Report,
  Work,
  Assessment,
} from "@mui/icons-material";

const AdminDashboard: React.FC = () => {
  const statsCards = [
    {
      title: "Total de Usuários",
      value: "-",
      icon: People,
      color: "primary.main",
    },
    {
      title: "Denúncias Pendentes",
      value: "-",
      icon: Report,
      color: "warning.main",
    },
    {
      title: "Projetos Ativos",
      value: "-",
      icon: Work,
      color: "success.main",
    },
    {
      title: "Relatórios",
      value: "-",
      icon: Assessment,
      color: "info.main",
    },
  ];

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Bem-vindo ao painel administrativo
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  p: 2,
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: card.color,
                    mr: 2,
                    width: 56,
                    height: 56,
                  }}
                >
                  <IconComponent />
                </Avatar>
                <CardContent sx={{ flex: 1, p: 0, "&:last-child": { pb: 0 } }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {card.title}
                  </Typography>
                  <Typography variant="h4" component="div">
                    {card.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Recent Activity */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Atividades Recentes
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Nenhuma atividade recente
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Estatísticas Rápidas
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Dados em tempo real em breve
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </AdminLayout>
  );
};

export default AdminDashboard;