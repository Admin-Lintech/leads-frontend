import useSettings from "@/hooks/useSettings";
import { useAppDispatch, useAppSelector } from "@/stores";
import type { CustomPalette } from "@/theme/palette";
import { Box, Divider, Grid, Icon, TextField, Typography, useTheme, useMediaQuery, CircularProgress, Skeleton } from "@mui/material";
import { useEffect, useRef, useState, useMemo } from "react";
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
  const initializedRef = useRef(false);
  const [ready, setReady] = useState(false);

  console.log(settings);
  // numeric safe values
  const min = Number(settings?.minCreditValue ?? NaN);
  const max = Number(settings?.maxCreditValue ?? NaN);
  const unitPrice = Number(settings?.creditPrice ?? 0);

  const effectiveConnections = settings?.minCreditValue;
  const effConnectionsNum = Number(effectiveConnections) || 0;

  useEffect(() => {
    if (isShowingSuccessModal) dispatch(setConnections(unitPrice));
  }, [isShowingSuccessModal]);
  useEffect(() => {
    if (!initializedRef.current && !Number.isNaN(min)) {
      if (!connections || connections < min || (Number.isFinite(max) && connections > max)) {
        dispatch(setConnections(min));
      }
      initializedRef.current = true;
      setReady(true);
    }
  }, [min, max, connections, dispatch]);
  useEffect(() => {
    if (!ready && !Number.isNaN(min)) setReady(true);
  }, [min, ready]);

  const totalConnectionsPrice = effConnectionsNum * unitPrice;

  const formattedTotalPrice = useMemo(() => {
    const safePrice = Number.isFinite(totalConnectionsPrice) ? totalConnectionsPrice : 0;
    return (safePrice / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [totalConnectionsPrice]);

  if (!ready || !settings || isNaN(unitPrice) || isNaN(min) || isNaN(max)) {
    return (
      <Box
        sx={{
          backgroundColor: "primary.main",
          color: "#fff",
          padding: { xs: "2rem 1.5rem", md: "3rem 2rem" },
          borderRadius: "12px",
          width: "100%",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          minHeight: "300px"
        }}
      >
        <Grid sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}>
          {/* Total a pagar */}
          <Skeleton variant="text" width="120px" height={24} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
          <Skeleton variant="text" width="180px" height={48} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />

          {/* Pagamento seguro */}
          <Grid display="flex" alignItems="center" gap={1}>
            <Skeleton variant="circular" width={16} height={16} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
            <Skeleton variant="text" width="100px" height={20} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
          </Grid>

          <Divider sx={{ width: "100%", backgroundColor: "rgba(255, 255, 255, 0.1)" }} />

          {/* Conexões */}
          <Grid display="flex" justifyContent="space-between" width="100%">
            <Skeleton variant="text" width="80px" height={24} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
            <Skeleton variant="rectangular" width="120px" height={36} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
          </Grid>

          <Divider sx={{ width: "100%", backgroundColor: "rgba(255, 255, 255, 0.1)" }} />

          {/* Resumo e valores */}
          <Grid display="flex" flexDirection="column" gap={2}>
            {[1, 2].map((item) => (
              <Grid key={item} display="flex" justifyContent="space-between">
                <Skeleton variant="text" width="80px" height={24} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
                <Skeleton variant="text" width="100px" height={24} sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Box>
    );
  }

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
            <Typography sx={{ display: "block" }}>{effectiveConnections}</Typography>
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
                  cursor: effectiveConnections > (isNaN(min) ? 0 : min) ? "pointer" : "not-allowed",
                  color: effectiveConnections > (isNaN(min) ? 0 : min) ? "#fff" : "#ccc",
                }}
                onClick={() => {
                  const lower = isNaN(min) ? 0 : min;
                  const desired = effConnectionsNum > lower ? effConnectionsNum - 1 : lower;
                  dispatch(setConnections(desired));
                }}
              >
                <FaMinusSquare />
              </Icon>
              <TextField
                value={effectiveConnections}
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
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isNaN(val)) return;
                  if (!isNaN(min) && val < min) {
                    dispatch(setConnections(min));
                    return;
                  }
                  if (!isNaN(max) && val > max) {
                    dispatch(setConnections(max));
                    return;
                  }
                  dispatch(setConnections(val));
                }}
              />
              <Icon
                sx={{
                  fontSize: { xs: "1.4rem", md: "1rem" },
                  cursor: effectiveConnections < (isNaN(max) ? Infinity : max) ? "pointer" : "not-allowed",
                  color: effectiveConnections < (isNaN(max) ? Infinity : max) ? "#fff" : "#ccc",
                }}
                onClick={() => {
                  const upper = isNaN(max) ? Infinity : max;
                  if (effConnectionsNum < upper) dispatch(setConnections(effConnectionsNum + 1));
                }}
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
