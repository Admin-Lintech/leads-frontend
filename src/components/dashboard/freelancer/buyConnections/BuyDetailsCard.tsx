import { useAppDispatch, useAppSelector } from "@/stores";
import type { CustomPalette } from "@/theme/palette";
import { Box, Divider, Grid, Icon, TextField, Typography, CircularProgress } from "@mui/material";
import { useEffect, useRef, useState, useMemo } from "react";
import { FaLock, FaMinusSquare, FaPlusSquare } from "react-icons/fa";
import { setConnections } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import apiClient from "@/api/api";

interface Settings {
  creditPrice: number;
  minCreditValue: number;
  maxCreditValue: number;
}

export default function BuyDetailsCard() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const connections = useAppSelector((state) => state.buyConnections.connections);

  const dispatch = useAppDispatch();
  const isShowingSuccessModal = useAppSelector((state) => state.buyConnections.showSuccessModal);
  const isProcessingPayment = useAppSelector((state) => state.buyConnections.isProcessingPayment);
  const paymentGenerated = useAppSelector((state) => !!state.buyConnections.pixQrCode);
  const initializedRef = useRef(false);

  const min = Number(settings?.minCreditValue ?? NaN);
  const max = Number(settings?.maxCreditValue ?? NaN);
  const unitPrice = Number(settings?.creditPrice ?? 0);

  const effectiveConnections = connections || min;
  const effConnectionsNum = Number(effectiveConnections) || 0;

  const fetchInitialSettings = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/settings");
      const data = response.data;
      
      const fetchedSettings: Settings = {
        creditPrice: parseInt(data.credit_price, 10),
        minCreditValue: parseInt(data.min_credit_value, 10),
        maxCreditValue: parseInt(data.max_credit_value, 10),
      };
      
      setSettings(fetchedSettings);
      
      if (!initializedRef.current) {
        const minVal = fetchedSettings.minCreditValue;
        if (!connections || connections < minVal || connections > fetchedSettings.maxCreditValue) {
          dispatch(setConnections(minVal));
        }
        initializedRef.current = true;
      }
    } catch (error) {
      console.error("Erro ao carregar configurações:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialSettings();
  }, []);

  useEffect(() => {
    if (isShowingSuccessModal && settings) {
      dispatch(setConnections(settings.minCreditValue));
    }
  }, [isShowingSuccessModal, settings, dispatch]);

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

  const formattedUnitPrice = useMemo(() => {
    const safePrice = Number.isFinite(unitPrice) ? unitPrice : 0;
    return (safePrice / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [unitPrice]);

  if (loading || !settings || isNaN(unitPrice) || isNaN(min) || isNaN(max)) {
    return (
      <Box
        sx={{
          backgroundColor: "primary.main",
          color: "#fff",
          padding: { xs: "2rem 1.5rem", md: "3rem 2rem" },
          borderRadius: "12px",
          width: "100%",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          minHeight: "400px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <CircularProgress sx={{ color: "#fff", mb: 2 }} size={48} />
        <Typography variant="body1" sx={{ color: "#fff", textAlign: "center" }}>
          Carregando configurações...
        </Typography>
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
          Informações
        </Typography>
        <Grid display={"flex"} flexDirection="column" gap={1} mb={2} width={"100%"}>
          <Grid display={"flex"} alignItems="center" justifyContent={"space-between"}>
            <Typography variant="body2">Valor por conexão</Typography>
            <Typography variant="body2" sx={{ fontWeight: "bold" }}>{formattedUnitPrice}</Typography>
          </Grid>
          <Grid display={"flex"} alignItems="center" justifyContent={"space-between"}>
            <Typography variant="body2">Mínimo de conexões</Typography>
            <Typography variant="body2" sx={{ fontWeight: "bold" }}>{min}</Typography>
          </Grid>
          <Grid display={"flex"} alignItems="center" justifyContent={"space-between"}>
            <Typography variant="body2">Máximo de conexões</Typography>
            <Typography variant="body2" sx={{ fontWeight: "bold" }}>{max}</Typography>
          </Grid>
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
