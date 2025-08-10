import useSettings from "@/hooks/useSettings";
import { useAppDispatch, useAppSelector } from "@/stores";
import type { CustomPalette } from "@/theme/palette";
import { Box, Divider, Grid, Icon, TextField, Typography } from "@mui/material";
import { useEffect } from "react";
import { FaLock, FaMinusSquare, FaPlusSquare } from "react-icons/fa";
import { setConnections } from "@/stores/freelancer/connections/buyConnections/buyConnections";

export default function BuyDetailsCard() {
  const settings = useSettings();
  const connections = useAppSelector((state) => state.buyConnections.connections);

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
        >
          <Typography>Conexões</Typography>
          {paymentGenerated || isProcessingPayment ? (
            <Typography sx={{ display: "block" }}>{connections}</Typography>
          ) : (
            <Grid
              display={"flex"}
              alignItems="center"
              gap={1}
              ml={2}
              sx={{
                width: "22%",
              }}
            >
              <Icon
                sx={{
                  fontSize: "1rem",
                  cursor: connections > settings.minCreditValue ? "pointer" : "not-allowed",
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
                  width: "auto",
                  borderRadius: "5px",
                  "& input": {
                    padding: "0.2rem 0.5rem",
                    textAlign: "center",
                  },
                }}
                onChange={(e) => setConnections(Number(e.target.value))}
              />
              <Icon
                sx={{
                  fontSize: "1rem",
                  cursor: connections < settings.maxCreditValue ? "pointer" : "not-allowed",
                }}
                onClick={() =>
                  connections < settings.maxCreditValue && dispatch(setConnections(connections + 1))
                }
              >
                <FaPlusSquare />
              </Icon>
            </Grid>
          )}

          <Typography sx={{ fontWeight: "bold", ml: 1 }}>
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
