import { ConnectionsBox } from "@/components/dashboard/freelancer/manageConnections/styles";
import ConnectionsChart from "@/components/dashboard/freelancer/manageConnections/chart/ConnectionsChart";
// import TransactionHistory from "@/components/dashboard/freelancer/manageConnections/TransactionHistory";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";
import DashboardLayout from "@/layouts/DashboardLayout";
import type { CustomPalette } from "@/theme/palette";
import { Box, Button, Divider, Grid, Paper, Typography } from "@mui/material";
import { useEffect } from "react";
import { FaCreditCard } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { useAppDispatch, useAppSelector } from "@/stores";
import {
  fetchConnectionsState,
  fetchConnectionStats,
} from "@/stores/freelancer/connections/myConnections/myConnectionsActions";

export default function ManageConnections() {
  const { goToConnections, resetHeader } = useHeaderTabs();
  const navigate = useNavigate();
  const { connections } = useAppSelector((state) => state.myConnections);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchConnectionStats());
    dispatch(fetchConnectionsState());
    goToConnections();

    return () => {
      resetHeader();
    };
  }, []);

  return (
    <DashboardLayout>
      <Grid container mb={{ xs: 2, md: 3 }}>
        <Typography 
          variant="h5" 
          sx={{ 
            fontWeight: "bold", 
            color: "primary.main",
            fontSize: { xs: "1.25rem", md: "1.5rem" },
            mb: 1,
          }}
        >
          Gerenciar conexões
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            mb: { xs: 2, md: 4 },
            fontSize: { xs: "0.875rem", md: "1rem" },
            lineHeight: 1.5,
          }}
        >
          Tenha total controle sobre sua rede. Aqui você pode adquirir novas conexões estratégicas e
          monitorar de perto o volume de contatos disponíveis e já utilizados, garantindo o melhor
          aproveitamento dos seus recursos.
        </Typography>

        <Paper
          sx={{
            p: { xs: 2, md: 3 },
            backgroundColor: (theme) => (theme.palette as CustomPalette).blue[200],
            width: "100%",
            borderRadius: "8px",
            border: (theme) => `1px solid ${(theme.palette as CustomPalette).blue[400]}`,
            boxShadow: (theme) => `0 2px 4px ${(theme.palette as CustomPalette).blue[400]}`,
          }}
        >
          <Grid 
            container 
            spacing={{ xs: 2, md: 3 }}
            sx={{ alignItems: "stretch" }}
          >
            {/* Card principal com conexões restantes */}
            <Grid 
              size={{ xs: 12, sm: 6, md: 4 }}
              sx={{ display: "flex" }}
            >
              <Box
                sx={{
                  backgroundColor: "primary.main",
                  borderRadius: "8px",
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  py: { xs: 2, md: 2.5 },
                  px: 2,
                  width: "100%",
                  minHeight: { xs: "120px", md: "140px" },
                }}
              >
                <Typography 
                  variant="h2" 
                  sx={{ 
                    fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                    lineHeight: 1,
                    fontWeight: "bold",
                  }}
                >
                  {connections.currentConnections}
                </Typography>
                <Typography 
                  sx={{ 
                    fontSize: { xs: "1rem", md: "1.3rem" }, 
                    textAlign: "center",
                    mt: 0.5,
                  }}
                >
                  Conexões <br /> restantes
                </Typography>
              </Box>
            </Grid>

            {/* Cards de estatísticas */}
            <Grid 
              size={{ xs: 12, sm: 6, md: 8 }}
              sx={{ 
                display: "flex", 
                flexDirection: { xs: "column", sm: "column" },
                gap: { xs: 2, md: 3 },
                justifyContent: "space-between",
              }}
            >
              {/* Conexões usadas */}
              <Box sx={{ flex: 1 }}>
                <ConnectionsBox 
                  sx={{ 
                    fontSize: { xs: "1.5rem", md: "1rem" },
                    mb: 0.5,
                  }}
                >
                  {connections.lastMonthUsedConnections}
                </ConnectionsBox>
                <Typography
                  sx={{
                    fontSize: { xs: "0.8rem", md: "1rem" },
                    /* textAlign: { xs: "center", sm: "left" }, */
                  }}
                >
                  Conexões usadas no mês
                </Typography>
              </Box>

              {/* Conexões compradas */}
              <Box sx={{ flex: 1 }}>
                <ConnectionsBox
                  sx={{ 
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    mb: 0.5,
                  }}
                >
                  {connections.lastMonthPurchasedConnections}
                </ConnectionsBox>
                <Typography
                  sx={{
                    fontSize: { xs: "0.8rem", md: "1rem" },
                    /* textAlign: { xs: "center", sm: "left" }, */
                  }}
                >
                  Conexões compradas no mês
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: { xs: 2, md: 3 } }} />

          <Grid
            container
            sx={{
              display: "flex",
              justifyContent: { xs: "center", sm: "flex-start" },
            }}
          >
            <Button
              sx={{
                backgroundColor: (theme) => (theme.palette as CustomPalette).primary.main,
                color: "white",
                textTransform: "none",
                px: { xs: 3, md: 4 },
                py: { xs: 1, md: 1.2 },
                borderRadius: "8px",
                fontSize: { xs: "0.875rem", md: "1rem" },
                width: { xs: "100%", sm: "auto" },
                maxWidth: { xs: "300px", sm: "none" },
                "&:hover": {
                  backgroundColor: (theme) => (theme.palette as CustomPalette).primary.dark,
                },
              }}
              startIcon={<FaCreditCard />}
              onClick={() => navigate(DashboardRoutes.BUY_CONNECTIONS)}
            >
              Comprar conexões
            </Button>
          </Grid>
        </Paper>
      </Grid>

      <ConnectionsChart />

      {/* <TransactionHistory /> */}
    </DashboardLayout>
  );
}
