import type { CustomPalette } from "@/theme/palette";
import { Box, Button, Divider, Grid, Icon, OutlinedInput, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { FaCopy, FaCreditCard } from "react-icons/fa";
import QRCode from "qrcode";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { useAppDispatch, useAppSelector } from "@/stores";
import { pixPayment } from "@/stores/freelancer/connections/buyConnections/buyConnectionsActions";

export default function PixPaymentArea() {
  const [min, setMin] = useState("");
  const [sec, setSec] = useState("");
  const [qrCodeImage, setQrCodeImage] = useState("");

  const pixQrCode = useAppSelector((state) => state.buyConnections.pixQrCode);
  const pixLoading = useAppSelector((state) => state.buyConnections.isProcessingPayment);
  const dispatch = useAppDispatch();
  const connections = useAppSelector((state) => state.buyConnections.connections);

  const generatePixPayment = async () => {
    dispatch(pixPayment(connections));
  };

  useEffect(() => {
    if (pixQrCode) {
      let totalSeconds = 10 * 60;
      setMin(String(Math.floor(totalSeconds / 60)).padStart(2, "0"));
      setSec(String(totalSeconds % 60).padStart(2, "0"));

      const timer = setInterval(() => {
        totalSeconds -= 1;
        setMin(String(Math.floor(totalSeconds / 60)).padStart(2, "0"));
        setSec(String(totalSeconds % 60).padStart(2, "0"));
        if (totalSeconds <= 0) {
          clearInterval(timer);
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
  }, [pixQrCode]);

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        const url = await QRCode.toDataURL(pixQrCode!, {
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

    if (pixQrCode) {
      generateQRCode();
    }
  }, [pixQrCode]);

  if (pixQrCode) {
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
          <Box
            sx={{
              width: "170px",
              height: "170px",
              backgroundColor: "blue.200",
              display: "flex",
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
                color: "primary.dark",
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
        </Grid>
        <Grid size={12}>
          <OutlinedInput
            placeholder="Chave PIX"
            fullWidth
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
            value={pixQrCode}
            endAdornment={
              <Button
                sx={{
                  backgroundColor: "primary.main",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "0.3rem",
                  fontSize: "0.5rem",
                  width: "30%",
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
                  <FaCopy />
                </Icon>
                Copiar código PIX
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
        disabled={pixLoading}
      >
        {pixLoading ? (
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
