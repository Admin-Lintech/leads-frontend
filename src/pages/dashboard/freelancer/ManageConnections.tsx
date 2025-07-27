import BuyDetailsCard from "@/components/dashboard/freelancer/buyConnections/BuyDetailsCard";
import CardPaymentArea from "@/components/dashboard/freelancer/buyConnections/CardPaymentArea";
import PixPaymentArea from "@/components/dashboard/freelancer/buyConnections/PixPaymentArea";
import { PaymentMethodBox } from "@/components/dashboard/freelancer/buyConnections/styles";
import { ConnectionsBox } from "@/components/dashboard/freelancer/manageConnections/styles";
import TransactionHistory from "@/components/dashboard/freelancer/manageConnections/TransactionHistory";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";
import DashboardLayout from "@/layouts/DashboardLayout";
import type { CustomPalette } from "@/theme/palette";
import { Box, Button, Divider, Grid, Icon, Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaCreditCard } from "react-icons/fa";
import { MdPix } from "react-icons/md";

export default function ManageConnections() {
  const { goToConnections, resetHeader } = useHeaderTabs();

  useEffect(() => {
    goToConnections();

    return () => {
      resetHeader();
    };
  }, []);

  const connections = 10; // Example value, replace with actual data

  return (
    <DashboardLayout>
      <Grid container mb={"3rem"}>
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "primary.main" }}>
          Gerenciar conexões
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Tenha total controle sobre sua rede. Aqui você pode adquirir novas conexões estratégicas e
          monitorar de perto o volume de contatos disponíveis e já utilizados, garantindo o melhor
          aproveitamento dos seus recursos.
        </Typography>

        <Paper
          sx={{
            p: 2,
            backgroundColor: (theme) => (theme.palette as CustomPalette).blue[200],
            width: "100%",
            borderRadius: "8px",
            border: (theme) => `1px solid ${(theme.palette as CustomPalette).blue[400]}`,
            boxShadow: (theme) => `0 2px 4px ${(theme.palette as CustomPalette).blue[400]}`,
          }}
        >
          <Grid size={12} sx={{ display: "flex", gap: 2 }}>
            <Grid size={3}>
              <Box
                sx={{
                  backgroundColor: "primary.main",
                  borderRadius: "8px",
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 2.5,
                }}
              >
                <Typography variant="h2">{connections}</Typography>
                <Typography sx={{ fontSize: "1.3rem", textAlign: "center" }}>
                  Conexões <br /> restantes
                </Typography>
              </Box>
            </Grid>

            <Grid
              size={9}
              sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <Grid>
                <ConnectionsBox>2</ConnectionsBox>
                <Typography>Conexões usadas no mês</Typography>
              </Grid>
              <Grid>
                <ConnectionsBox>5</ConnectionsBox>
                <Typography>Conexões compradas no mês</Typography>
              </Grid>
            </Grid>
          </Grid>

          <Divider sx={{ my: 2 }} />

          <Grid
            size={12}
            sx={{
              display: "flex",
              justifyContent: "flex-start",
            }}
          >
            <Button
              sx={{
                backgroundColor: (theme) => (theme.palette as CustomPalette).primary.main,
                color: "white",
                textTransform: "none",
                px: 4,
                py: 1,
                borderRadius: "8px",
              }}
              startIcon={<FaCreditCard />}
            >
              Comprar conexões
            </Button>
          </Grid>
        </Paper>
      </Grid>

      <TransactionHistory />
    </DashboardLayout>
  );
}
