import type { CustomPalette } from "@/theme/palette";
import { Box, Button, Divider, Grid, Icon, OutlinedInput, Typography, Alert } from "@mui/material";
import { useEffect, useState } from "react";
import { FaCopy, FaCreditCard, FaCheck, FaSpinner } from "react-icons/fa";
import QRCode from "qrcode";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { useAppDispatch, useAppSelector } from "@/stores";
import { pixPayment } from "@/stores/freelancer/connections/buyConnections/buyConnectionsActions";
import { showToast, ToastSeverity } from "@/stores/toast";
import { usePaymentPolling } from "@/hooks/usePaymentPolling";
import { resetPaymentState } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import { PAYMENT_POLLING_CONFIG } from "@/config/payment";
import { useValidateCreditPurchase } from "@/hooks/useValidateCreditPurchase";

export default function PixPaymentArea() {
  const [min, setMin] = useState("");
  const [sec, setSec] = useState("");
  const [qrCodeImage, setQrCodeImage] = useState("");
  const [copied, setCopied] = useState(false);

  const pixQrCode = useAppSelector((state) => state.buyConnections.pixQrCode);
  const pixLoading = useAppSelector((state) => state.buyConnections.isProcessingPayment);
  const paymentStatus = useAppSelector((state) => state.buyConnections.paymentStatus);
  const isPolling = useAppSelector((state) => state.buyConnections.isPolling);
  const initialBalance = useAppSelector((state) => state.buyConnections.initialBalance);
  const currentBalance = useAppSelector((state) => state.buyConnections.currentBalance);
  
  const dispatch = useAppDispatch();
  const connections = useAppSelector((state) => state.buyConnections.connections);
  const validatePurchase = useValidateCreditPurchase();

  const { startPolling } = usePaymentPolling({
    expectedCredits: connections,
    onStatusChange: (status) => {
      console.log('Status do pagamento alterado:', status);
    },
    onComplete: (status) => {
      if (status === 'paid') {
        dispatch(showToast({
          message: `Pagamento aprovado! ${connections} créditos adicionados à sua conta.`,
          severity: ToastSeverity.Success,
        }));
      }
    },
  });

  const currentPixQrCode = pixQrCode;
  const currentLoading = pixLoading;

  const generatePixPayment = async () => {
    const isValid = await validatePurchase(connections);
    if (!isValid) {
      return;
    }

    const result = await dispatch(pixPayment(connections));
    if (pixPayment.fulfilled.match(result)) {
      setTimeout(() => startPolling(), 15000);
    }
  };

  const copyToClipboard = async () => {
    if (currentPixQrCode) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(currentPixQrCode);
        } else {
          // Fallback para navegadores que não suportam Clipboard API
          const textArea = document.createElement("textarea");
          textArea.value = currentPixQrCode;
          textArea.style.position = "fixed";
          textArea.style.left = "-999999px";
          textArea.style.top = "-999999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy'); // lembrar que esta depreciado
          document.body.removeChild(textArea);
        }
        
        setCopied(true);
        dispatch(showToast({
          message: "Código PIX copiado para a área de transferência!",
          severity: ToastSeverity.Success,
        }));
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        console.error("Erro ao copiar:", error);
        dispatch(showToast({
          message: "Erro ao copiar código PIX. Tente novamente.",
          severity: ToastSeverity.Error,
        }));
      }
    } else {
      console.log("Nenhum código PIX para copiar");
    }
  };

  useEffect(() => {
    if (currentPixQrCode) {
      let totalSeconds = PAYMENT_POLLING_CONFIG.qrCodeExpirationSeconds;
      setMin(String(Math.floor(totalSeconds / 60)).padStart(2, "0"));
      setSec(String(totalSeconds % 60).padStart(2, "0"));

      const timer = setInterval(() => {
        totalSeconds -= 1;
        if (totalSeconds >= 0) {
          setMin(String(Math.floor(totalSeconds / 60)).padStart(2, "0"));
          setSec(String(totalSeconds % 60).padStart(2, "0"));
        }
        if (totalSeconds <= 0) {
          clearInterval(timer);
          setQrCodeImage("");
        }
      }, 1000);

      return () => {
        clearInterval(timer);
        setMin("");
        setSec("");
      };
    }

    return () => {
      setMin("");
      setSec("");
    };
  }, [currentPixQrCode]);

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        const url = await QRCode.toDataURL(currentPixQrCode!, {
          width: 300,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
        });
        setQrCodeImage(url);
      } catch (error) {
        console.error("Erro ao gerar QR Code:", error);
      }
    };

    if (currentPixQrCode) {
      generateQRCode();
    }
  }, [currentPixQrCode]);

  // Limpeza do estado quando componente desmonta
  useEffect(() => {
    return () => {
      dispatch(resetPaymentState());
    };
  }, [dispatch]);

  if (currentPixQrCode) {
    return (
      <Grid size={12}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
          Instruções para pagamento PIX:
        </Typography>
        <ul style={{ listStyleType: "disc", paddingLeft: "2rem", marginTop: 0 }}>
          <li>
            <Typography variant="body1">Abra o app do seu banco e entre no ambiente Pix</Typography>
          </li>
          <li>
            <Typography variant="body1">
              Escolha Pagar com QR Code e aponte a câmera para o código ao lado.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">Confirme as informações e finalize sua compra.</Typography>
          </li>
        </ul>

        <Divider sx={{ my: 3 }} />
        <Grid
          size={12}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: 2,
            mb: 2,
          }}
        >
          {/* QR Code - Oculto em mobile */}
          <Box
            sx={{
              width: "170px",
              height: "170px",
              backgroundColor: "blue.200",
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "8px",
              overflow: "hidden",
              border: "1px solid #ccc",
            }}
          >
            <Box
              sx={{
                width: "150px",
                height: "150px",
                borderRadius: "8px",
                overflow: "hidden",
                backgroundColor: (theme) => (theme.palette as CustomPalette).blue[200],
              }}
            >
              {qrCodeImage && qrCodeImage.length && (
                <img src={qrCodeImage} alt="QR Code" style={{ width: "100%", height: "100%" }} />
              )}
            </Box>
          </Box>

          {/* Mensagem para mobile explicando que deve usar o código PIX */}
          <Box
            sx={{
              display: { xs: "block", md: "none" },
              textAlign: "center",
              p: 2,
              backgroundColor: (theme) => (theme.palette as CustomPalette).blue[200],
              borderRadius: "8px",
              border: "1px solid #e0e0e0",
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
              📱 Pagamento via Mobile
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Use o código PIX abaixo para fazer o pagamento pelo seu aplicativo bancário.
            </Typography>
          </Box>

          <Grid
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Icon
              sx={{
                fontSize: "1.4rem",
                color: "secondary.dark",
                position: "relative",
                bottom: "0.1rem",
              }}
            >
              <IoIosInformationCircleOutline />
            </Icon>
            <Typography variant="body1" sx={{ fontWeight: "bold", m: 0 }}>
              O código expira em {min}:{sec} minutos
            </Typography>
          </Grid>

          {/* Status do Pagamento */}
          {paymentStatus && (
            <Grid size={12} sx={{ mt: 2 }}>
              <Alert 
                severity={
                  paymentStatus === 'paid' ? 'success' :
                  paymentStatus === 'canceled' ? 'error' : 
                  'info'
                }
                icon={isPolling ? <FaSpinner className="animate-spin" /> : undefined}
              >
                {paymentStatus === 'pending' && isPolling && 'Aguardando confirmação do pagamento...'}
                {paymentStatus === 'pending' && !isPolling && 'Pagamento pendente'}
                {paymentStatus === 'paid' && 'Pagamento aprovado! Créditos adicionados à sua conta.'}
                {paymentStatus === 'canceled' && 'Pagamento cancelado.'}
              </Alert>
              
              {/* Debug: mostrar saldos */}
              {(initialBalance !== undefined && currentBalance !== undefined) && (
                <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'text.secondary' }}>
                  Saldo: {currentBalance} | Esperado: {(initialBalance || 0) + connections}
                </Typography>
              )}
            </Grid>
          )}
        </Grid>
        <Grid size={12}>
          <OutlinedInput
            placeholder="Chave PIX"
            fullWidth
            readOnly
            sx={{
              borderRadius: "8px",
              backgroundColor: (theme) => (theme.palette as CustomPalette).blue[200],
              justifyContent: "space-between",
              px: "0.5rem",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "gray.300",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "primary.main",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "primary.main",
              },
              "& .MuiInputBase-input": {
                color: "primary.main",
                width: "65%",
              },
            }}
            value={currentPixQrCode || ""}
            endAdornment={
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  copyToClipboard();
                }}
                disabled={!currentPixQrCode}
                sx={{
                  backgroundColor: copied ? "success.main" : "primary.main",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "0.3rem",
                  fontSize: "0.5rem",
                  width: "30%",
                  "&:hover": {
                    backgroundColor: copied ? "success.dark" : "secondary.dark",
                  },
                  "&:disabled": {
                    backgroundColor: "grey.400",
                    color: "#fff",
                  },
                }}
              >
                <Icon
                  sx={{
                    position: "relative",
                    bottom: "0.2rem",
                    fontSize: "1rem",
                    mr: "0.2rem",
                  }}
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                </Icon>
                {copied ? "Copiado!" : "Copiar código PIX"}
              </Button>
            }
          />
        </Grid>
      </Grid>
    );
  }

  return (
    <Grid size={12}>
      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
        Instruções para pagamento PIX:
      </Typography>
      <ul style={{ listStyleType: "disc", paddingLeft: "2rem", marginTop: 0 }}>
        <li>
          <Typography variant="body1">Abra seu aplicativo bancário ou de pagamento.</Typography>
        </li>
        <li>
          <Typography variant="body1">Selecione a opção de pagamento via PIX.</Typography>
        </li>
        <li>
          <Typography variant="body1"> Insira a chave PIX do destinatário.</Typography>
        </li>
      </ul>

      <Divider sx={{ my: 3 }} />
      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{
          borderRadius: "8px",
          padding: "0.8rem 1rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          textTransform: "none",
        }}
        onClick={generatePixPayment}
        disabled={currentLoading}
      >
        {currentLoading ? (
          <Typography>Gerando...</Typography>
        ) : (
          <>
            {" "}
            <Icon
              sx={{
                position: "relative",
                bottom: "0.3rem",
              }}
            >
              <FaCreditCard />
            </Icon>
            <Typography>Gerar código de pagamento</Typography>
          </>
        )}
      </Button>
    </Grid>
  );
}