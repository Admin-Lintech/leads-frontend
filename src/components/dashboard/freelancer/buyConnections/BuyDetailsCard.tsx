import useSettings from "@/hooks/useSettings";
import { useAppDispatch, useAppSelector } from "@/stores";
import type { CustomPalette } from "@/theme/palette";
import { Box, Divider, Grid, Icon, TextField, Typography, useTheme, useMediaQuery } from "@mui/material";
import { useEffect } from "react";
import { FaLock, FaMinusSquare, FaPlusSquare } from "react-icons/fa";
import { setConnections } from "@/stores/freelancer/connections/buyConnections/buyConnections";

export default function BuyDetailsCard() {
  const settings = useSettings();
  const connections = useAppSelector((state) => state.buyConnections.connections);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useAppDispatch();
  const isShowingSuccessModal = useAppSelector((state) => state.buyConnections.showSuccessModal);
  const isProcessingPayment = useAppSelector((state) => state.buyConnections.isProcessingPayment);
  const paymentGenerated = useAppSelector((state) => !!state.buyConnections.pixQrCode);

  useEffect(() => {
    if (isShowingSuccessModal) dispatch(setConnections(settings.creditPrice));
  }, [isShowingSuccessModal]);

  const totalConnectionsPrice = connections * settings.creditPrice;

  const formattedTotalPrice = (totalConnectionsPrice / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <Box
      sx={{
        backgroundColor: "primary.main",
        color: "#fff",
        padding: { xs: "2rem 1.5rem", md: "3rem 2rem" },
        borderRadius: "12px",
        width: "100%",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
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
          <strong>{formattedTotalPrice}</strong>
        </Typography>
        <Grid display={"flex"} alignItems="center" gap={1} mb={2}>
          <Icon
            sx={{
              color: "green",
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
        <Grid
          display={"flex"}
          mb={2}
          alignItems="center"
          justifyContent={"space-between"}
          width={"100%"}
          sx={{
            flexWrap: { xs: "wrap", md: "nowrap" },
            gap: { xs: 1, md: 0 }
          }}
        >
          <Typography sx={{ 
            flex: { xs: "1 1 100%", md: "auto" },
            mb: { xs: 1, md: 0 }
          }}>
            Conexões
          </Typography>
          {paymentGenerated || isProcessingPayment ? (
            <Typography sx={{ display: "block" }}>{connections}</Typography>
          ) : (
            <Grid
              display={"flex"}
              alignItems="center"
              gap={{ xs: 2, md: 1 }}
              sx={{
                flex: { xs: "1 1 100%", md: "auto" },
                justifyContent: { xs: "center", md: "flex-end" },
                width: { xs: "100%", md: "auto" },
                minWidth: { xs: "140px", md: "auto" }
              }}
            >
              <Icon
                sx={{
                  fontSize: { xs: "1.4rem", md: "1rem" },
                  cursor: connections > settings.minCreditValue ? "pointer" : "not-allowed",
                  color: connections > settings.minCreditValue ? "#fff" : "#ccc",
                }}
                onClick={() =>
                  dispatch(
                    setConnections(
                      connections > settings.minCreditValue
                        ? connections - 1
                        : settings.minCreditValue
                    )
                  )
                }
              >
                <FaMinusSquare />
              </Icon>
              <TextField
                value={connections}
                variant="outlined"
                sx={{
                  backgroundColor: "#fff",
                  width: { xs: "60px", md: "45px" },
                  borderRadius: "8px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                  },
                  "& input": {
                    padding: { xs: "8px 12px", md: "6px 8px" },
                    textAlign: "center",
                    fontSize: { xs: "1.1rem", md: "0.9rem" },
                    fontWeight: "600",
                    color: "#333",
                  },
                }}
                onChange={(e) => setConnections(Number(e.target.value))}
              />
              <Icon
                sx={{
                  fontSize: { xs: "1.4rem", md: "1rem" },
                  cursor: connections < settings.maxCreditValue ? "pointer" : "not-allowed",
                  color: connections < settings.maxCreditValue ? "#fff" : "#ccc",
                }}
                onClick={() =>
                  connections < settings.maxCreditValue && dispatch(setConnections(connections + 1))
                }
              >
                <FaPlusSquare />
              </Icon>
            </Grid>
          )}

          <Typography sx={{ 
            fontWeight: "bold", 
            ml: { xs: 0, md: 1 },
            flex: { xs: "1 1 100%", md: "auto" },
            textAlign: { xs: "center", md: "right" },
            mt: { xs: 1, md: 0 }
          }}>
            <strong>{formattedTotalPrice}</strong>
          </Typography>
        </Grid>
        <Divider sx={{ width: "100%", mb: 3, backgroundColor: "gray.300" }} />
        <Grid display={"flex"} flexDirection="column" gap={1} size={12}>
          <Grid display={"flex"} alignItems="center" justifyContent={"space-between"} size={12}>
            <Typography
              variant="body2"
              sx={{
                color: (theme) => (theme.palette as CustomPalette).blue[400],
              }}
            >
              Subtotal
            </Typography>
            <Typography variant="body1">{formattedTotalPrice}</Typography>
          </Grid>
          {/* <Grid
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
                  </Grid> */}
          <Grid display={"flex"} alignItems="center" justifyContent={"space-between"} size={12}>
            <Typography
              sx={{
                color: (theme) => (theme.palette as CustomPalette).blue[400],
              }}
              variant="body2"
            >
              Parcelas
            </Typography>
            <Typography variant="body1">1x {formattedTotalPrice}</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ width: "100%", my: 3, backgroundColor: "gray.300" }} />
        <Grid display={"flex"} alignItems="center" justifyContent={"space-between"} size={12}>
          <Typography variant="body2">Total</Typography>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            <strong>{formattedTotalPrice}</strong>
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}
