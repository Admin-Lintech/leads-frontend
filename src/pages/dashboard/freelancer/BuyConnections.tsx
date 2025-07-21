import CouponForm from "@/components/dashboard/freelancer/buyConnections/CouponForm";
import PixPaymentArea from "@/components/dashboard/freelancer/buyConnections/PixPaymentArea";
import { PaymentMethodBox } from "@/components/dashboard/freelancer/buyConnections/styles";
import DashboardLayout from "@/layouts/DashboardLayout";
import type { CustomPalette } from "@/theme/palette";
import { Box, Divider, Grid, Icon, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { FaArrowLeft, FaCreditCard, FaLock, FaMinusSquare, FaPlusSquare } from "react-icons/fa";
import { MdPix } from "react-icons/md";

enum PaymentMethod {
  CREDIT_CARD = "CREDIT_CARD",
  PIX = "PIX",
}

export default function BuyConnections() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    PaymentMethod.CREDIT_CARD
  );
  return (
    <DashboardLayout>
      <Grid container spacing={2} px={"15%"} py={4}>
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
          <Grid size={6}>
            <CouponForm />

            <Divider
              sx={{
                my: 4,
              }}
            />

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

            {paymentMethod === PaymentMethod.PIX && <PixPaymentArea />}
          </Grid>
          <Grid size={6}>
            <Box
              sx={{
                backgroundColor: "primary.main",
                color: "#fff",
                padding: "3rem 2rem",
                borderRadius: "8px",
                width: "100%",
              }}
            >
              <Grid
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "column",
                }}
              >
                <Typography variant="body1" sx={{ mb: 1 }}>
                  Total a pagar
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                  <strong>R$ 100,00</strong>
                </Typography>
                <Grid display={"flex"} alignItems="center" gap={1} mb={2}>
                  <Icon
                    sx={{
                      color: "green.500",
                      fontSize: "1rem",
                    }}
                  >
                    <FaLock />
                  </Icon>
                  <Typography variant="body2">Pagamento seguro</Typography>
                </Grid>
                <Divider sx={{ width: "100%", mb: 2, backgroundColor: "gray.300" }} />
                <Typography
                  variant="body2"
                  sx={{
                    mb: 1,
                    textAlign: "left",
                    width: "100%",
                    color: (theme) => (theme.palette as CustomPalette).blue[400],
                  }}
                >
                  Resumo do pedido
                </Typography>
                <Grid display={"flex"} mb={2} alignItems="center" justifyContent={"space-between"}>
                  <Typography>Conexões</Typography>
                  <Grid
                    display={"flex"}
                    alignItems="center"
                    gap={1}
                    ml={2}
                    sx={{
                      width: "20%",
                    }}
                  >
                    <Icon
                      sx={{
                        fontSize: "1rem",
                      }}
                    >
                      <FaMinusSquare />
                    </Icon>
                    <TextField
                      value="5"
                      variant="outlined"
                      sx={{
                        backgroundColor: "#fff",
                        width: "auto",
                        borderRadius: "5px",
                        "& input": {
                          padding: "0.2rem 0.5rem",
                          textAlign: "center",
                        },
                      }}
                    />
                    <Icon
                      sx={{
                        fontSize: "1rem",
                      }}
                    >
                      <FaPlusSquare />
                    </Icon>
                  </Grid>
                  <Typography sx={{ fontWeight: "bold", ml: 1 }}>
                    <strong>R$ 100,00</strong>
                  </Typography>
                </Grid>
                <Divider sx={{ width: "100%", mb: 3, backgroundColor: "gray.300" }} />
                <Grid display={"flex"} flexDirection="column" gap={1} size={12}>
                  <Grid
                    display={"flex"}
                    alignItems="center"
                    justifyContent={"space-between"}
                    size={12}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: (theme) => (theme.palette as CustomPalette).blue[400],
                      }}
                    >
                      Subtotal
                    </Typography>
                    <Typography variant="body1">R$ 100,00</Typography>
                  </Grid>
                  <Grid
                    display={"flex"}
                    alignItems="center"
                    justifyContent={"space-between"}
                    size={12}
                  >
                    <Typography
                      sx={{
                        color: (theme) => (theme.palette as CustomPalette).blue[400],
                      }}
                      variant="body2"
                    >
                      Cupom
                    </Typography>
                    <Typography variant="body1">CUMPO25</Typography>
                  </Grid>
                  <Grid
                    display={"flex"}
                    alignItems="center"
                    justifyContent={"space-between"}
                    size={12}
                  >
                    <Typography
                      sx={{
                        color: (theme) => (theme.palette as CustomPalette).blue[400],
                      }}
                      variant="body2"
                    >
                      Desconto
                    </Typography>
                    <Typography variant="body1">-R$ 5,00</Typography>
                  </Grid>
                  <Grid
                    display={"flex"}
                    alignItems="center"
                    justifyContent={"space-between"}
                    size={12}
                  >
                    <Typography
                      sx={{
                        color: (theme) => (theme.palette as CustomPalette).blue[400],
                      }}
                      variant="body2"
                    >
                      Parcelas
                    </Typography>
                    <Typography variant="body1">1x R$ 100,00</Typography>
                  </Grid>
                </Grid>

                <Divider sx={{ width: "100%", my: 3, backgroundColor: "gray.300" }} />
                <Grid
                  display={"flex"}
                  alignItems="center"
                  justifyContent={"space-between"}
                  size={12}
                >
                  <Typography variant="body2">Total</Typography>
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    <strong>R$ 100,00</strong>
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
