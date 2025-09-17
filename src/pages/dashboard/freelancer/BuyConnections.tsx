import BuyDetailsCard from "@/components/dashboard/freelancer/buyConnections/BuyDetailsCard";
import CardPaymentArea from "@/components/dashboard/freelancer/buyConnections/CardPaymentArea";
import ConfirmedPaymentModal from "@/components/dashboard/freelancer/buyConnections/ConfirmedPaymentModal";
import PixPaymentArea from "@/components/dashboard/freelancer/buyConnections/PixPaymentArea";
import { PaymentMethodBox } from "@/components/dashboard/freelancer/buyConnections/styles";
import DashboardLayout from "@/layouts/DashboardLayout";
import { useAppSelector } from "@/stores";
import { Divider, Grid, Icon, Typography, Box, useTheme, useMediaQuery } from "@mui/material";
import { useState } from "react";
import { FaArrowLeft, FaCreditCard } from "react-icons/fa";
import { MdPix } from "react-icons/md";

enum PaymentMethod {
  CREDIT_CARD = "CREDIT_CARD",
  PIX = "PIX",
}

export default function BuyConnections() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    PaymentMethod.CREDIT_CARD
  );
  const pixQrCode = useAppSelector((state) => state.buyConnections.pixQrCode);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <DashboardLayout>
      {/* Header com botão voltar */}
      <Grid display={"flex"} alignItems="center" mb={2}>
        <Icon sx={{ mr: 1, color: "primary.main", fontSize: "1.1rem" }}>
          <FaArrowLeft />
        </Icon>
        <Typography
          sx={{
            cursor: "pointer",
            color: "primary.main",
            textDecoration: "underline",
            fontSize: { xs: "0.8rem", sm: "0.9rem" },
          }}
          onClick={() => window.history.back()}
        >
          Voltar para Gerenciar conexões
        </Typography>
      </Grid>

      {/* Título e descrição */}
      <Grid size={12} sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography 
          variant="h5" 
          sx={{ 
            fontWeight: "bold", 
            mb: 2, 
            color: "primary.main",
            fontSize: { xs: "1.5rem", md: "2rem" }
          }}
        >
          Comprar Conexões
        </Typography>
        <Typography 
          variant="body1"
          sx={{
            fontSize: { xs: "0.9rem", md: "1rem" },
            lineHeight: 1.6
          }}
        >
          Expanda sua rede de contatos em poucos cliques! Escolha seu pacote de conexões e finalize
          a compra com Pix ou Cartão de Crédito, de maneira simples e eficiente.
        </Typography>
      </Grid>

      {/* Card de detalhes no topo para mobile */}
      {isMobile && (
        <Box sx={{ 
          mb: "1.875rem",
          display: "flex",
          justifyContent: "center",
          paddingLeft: "1.5rem",
          width: "18.75rem"
        }}>
          <Box sx={{ width: "100%", maxWidth: "100%" }}>
            <BuyDetailsCard />
          </Box>
        </Box>
      )}

      {/* Layout principal */}
      <Grid 
        size={12} 
        display={"flex"} 
        gap={{ xs: 3, md: 6 }}
        sx={{
          flexDirection: { xs: "column", md: "row" }
        }}
      >
        {/* Área de pagamento */}
        <Grid 
          size={{ xs: 12, md: 7 }}
          sx={{ 
            order: { xs: 2, md: 1 },
            width: "100%"
          }}
        >
          {!pixQrCode && (
            <>
              <Typography sx={{ fontWeight: "bold", mb: 1, fontSize: { xs: "1rem", md: "1.1rem" } }}>
                Selecione a forma de pagamento
              </Typography>
              <Grid 
                size={12} 
                display={"flex"} 
                gap={{ xs: 1, md: 2 }}
                sx={{
                  flexDirection: "row"
                }}
              >
                <Grid size={6}>
                  <PaymentMethodBox
                    active={paymentMethod === PaymentMethod.CREDIT_CARD}
                    onClick={() => setPaymentMethod(PaymentMethod.CREDIT_CARD)}
                    sx={{
                      padding: { xs: "0.75rem", md: "1rem" }
                    }}
                  >
                    <Icon>
                      <FaCreditCard />
                    </Icon>
                    <Typography>Cartão</Typography>
                  </PaymentMethodBox>
                </Grid>
                <Grid size={6}>
                  <PaymentMethodBox
                    sx={{
                      textTransform: "uppercase",
                      padding: { xs: "0.75rem", md: "1rem" }
                    }}
                    active={paymentMethod === PaymentMethod.PIX}
                    onClick={() => setPaymentMethod(PaymentMethod.PIX)}
                  >
                    <Icon>
                      <MdPix />
                    </Icon>
                    <Typography>Pix</Typography>
                  </PaymentMethodBox>
                </Grid>
              </Grid>
              <Divider sx={{ my: { xs: 3, md: 4 } }} />
            </>
          )}

          {paymentMethod === PaymentMethod.PIX && <PixPaymentArea />}
          {paymentMethod === PaymentMethod.CREDIT_CARD && <CardPaymentArea />}
        </Grid>

        {/* Card de detalhes na lateral para desktop */}
        {!isMobile && (
          <Grid 
            size={{ md: 5 }}
            sx={{ 
              order: { md: 2 }
            }}
          >
            <BuyDetailsCard />
          </Grid>
        )}

        <ConfirmedPaymentModal />
      </Grid>
    </DashboardLayout>
  );
}
