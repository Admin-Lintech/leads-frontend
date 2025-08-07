import BuyDetailsCard from "@/components/dashboard/freelancer/buyConnections/BuyDetailsCard";
import CardPaymentArea from "@/components/dashboard/freelancer/buyConnections/CardPaymentArea";
import ConfirmedPaymentModal from "@/components/dashboard/freelancer/buyConnections/ConfirmedPaymentModal";
import PixPaymentArea from "@/components/dashboard/freelancer/buyConnections/PixPaymentArea";
import { PaymentMethodBox } from "@/components/dashboard/freelancer/buyConnections/styles";
import useSettings from "@/hooks/useSettings";
import DashboardLayout from "@/layouts/DashboardLayout";
import { useAppDispatch, useAppSelector } from "@/stores";
import { Divider, Grid, Icon, Typography } from "@mui/material";
import { useEffect, useState } from "react";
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

  return (
    <DashboardLayout>
      <Grid
        container
        px={"5%"}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Grid py={4} size={12} sx={{ maxWidth: "1000px" }}>
          <Grid display={"flex"} alignItems="center" mb={2}>
            <Icon sx={{ mr: 1, color: "primary.main", fontSize: "1.1rem" }}>
              <FaArrowLeft />
            </Icon>
            <Typography
              sx={{
                cursor: "pointer",
                color: "primary.main",
                textDecoration: "underline",
                fontSize: "0.9rem",
              }}
              onClick={() => window.history.back()}
            >
              Voltar para Gerenciar conexões
            </Typography>
          </Grid>
          <Grid size={12} sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2, color: "primary.main" }}>
              Comprar Conexões
            </Typography>
            <Typography variant="body1">
              Expanda sua rede de contatos em poucos cliques! Escolha seu pacote de conexões e
              finalize a compra com Pix ou Cartão de Crédito, de maneira simples e eficiente.
            </Typography>
          </Grid>
          <Grid size={12} display={"flex"} gap={6}>
            <Grid size={7}>
              {!pixQrCode && (
                <>
                  <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                    Selecione a forma de pagamento
                  </Typography>
                  <Grid size={12} display={"flex"} gap={2}>
                    <Grid size={6}>
                      <PaymentMethodBox
                        active={paymentMethod === PaymentMethod.CREDIT_CARD}
                        onClick={() => setPaymentMethod(PaymentMethod.CREDIT_CARD)}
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
                  <Divider sx={{ my: 4 }} />
                </>
              )}

              {paymentMethod === PaymentMethod.PIX && <PixPaymentArea />}
              {paymentMethod === PaymentMethod.CREDIT_CARD && <CardPaymentArea />}
            </Grid>
            <Grid size={5}>
              <BuyDetailsCard />
            </Grid>
          </Grid>
        </Grid>
        <ConfirmedPaymentModal />
      </Grid>
    </DashboardLayout>
  );
}
