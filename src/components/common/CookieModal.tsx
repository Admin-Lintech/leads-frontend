import React, { useState, useEffect } from "react";
import { Box, Typography, Button, Paper, IconButton, Slide, useTheme } from "@mui/material";
import { Close, Cookie } from "@mui/icons-material";
import type { CustomPalette } from "@/theme/palette";

interface CookieModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const CookieModal: React.FC<CookieModalProps> = ({ isOpen = false, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const cookieAccepted = localStorage.getItem("cookieAccepted");
      if (!cookieAccepted) {
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 2000);
        return () => clearTimeout(timer);
      }
    }
  }, [isOpen]);

  const handleAccept = () => {
    localStorage.setItem("cookieAccepted", "true");
    setIsVisible(false);
    onClose?.();
  };

  const handleDecline = () => {
    localStorage.setItem("cookieAccepted", "false");
    setIsVisible(false);
    onClose?.();
  };

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  if (!isVisible) return null;

  const theme = useTheme();

  return (
    <Slide direction="up" in={isVisible} mountOnEnter unmountOnExit>
      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          p: { xs: 2, md: 3 },
        }}
      >
        <Paper
          elevation={8}
          sx={{
            maxWidth: "1200px",
            margin: "0 auto",
            borderRadius: 3,
            border: "2px solid #B0C7E6",
            background: "linear-gradient(135deg, #FCFDFF 0%, #E6EDF7 100%)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 2, md: 3 },
              p: { xs: 3, md: 4 },
              flexWrap: { xs: "wrap", md: "nowrap" },
            }}
          >
            {/* Ícone */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: { xs: "60px", md: "80px" },
                height: { xs: "60px", md: "80px" },
                borderRadius: "50%",
                background: (theme) => (theme.palette as CustomPalette).primary.green,
                color: "white",
                flexShrink: 0,
              }}
            >
              <Cookie sx={{ fontSize: { xs: 28, md: 36 } }} />
            </Box>

            {/* Conteúdo */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="h6"
                component="h3"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 1,
                  fontSize: { xs: "1.1rem", md: "1.3rem" },
                }}
              >
                🍪 Esse site usa cookies
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#567BAD",
                  lineHeight: 1.5,
                  fontSize: { xs: "0.875rem", md: "1rem" },
                  mb: { xs: 2, md: 0 },
                }}
              >
                Utilizamos cookies para melhorar sua experiência, personalizar conteúdo e analisar o
                tráfego do site. Ao continuar navegando, você concorda com nosso uso de cookies.
              </Typography>
            </Box>

            {/* Botões */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", sm: "row" },
                minWidth: { xs: "100%", md: "auto" },
                alignItems: "stretch",
              }}
            >
              <Button
                variant="contained"
                onClick={handleAccept}
                sx={{
                  background: (theme) => (theme.palette as CustomPalette).primary.green,
                  color: "white",
                  fontWeight: 600,
                  textTransform: "none",
                  borderRadius: 2,
                  px: { xs: 3, md: 4 },
                  py: 1.5,
                  fontSize: { xs: "0.875rem", md: "1rem" },
                  boxShadow: "0 4px 12px rgba(254, 128, 8, 0.3)",
                  "&:hover": {
                    background: `linear-gradient(135deg, #e6720a 0%, ${theme.palette.secondary.dark} 100%)`,
                    boxShadow: "0 6px 16px rgba(254, 128, 8, 0.4)",
                  },
                }}
              >
                Aceitar Cookies
              </Button>
              <Button
                variant="outlined"
                onClick={handleDecline}
                sx={{
                  borderColor: "#B0C7E6",
                  color: "#567BAD",
                  fontWeight: 600,
                  textTransform: "none",
                  borderRadius: 2,
                  px: { xs: 3, md: 4 },
                  py: 1.5,
                  fontSize: { xs: "0.875rem", md: "1rem" },
                  "&:hover": {
                    borderColor: "#567BAD",
                    backgroundColor: "#E6EDF7",
                  },
                }}
              >
                Recusar
              </Button>
            </Box>

            {/* Botão Fechar */}
            <IconButton
              onClick={handleClose}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                color: "#567BAD",
                "&:hover": {
                  backgroundColor: "#E6EDF7",
                },
              }}
              size="small"
            >
              <Close fontSize="small" />
            </IconButton>
          </Box>

          {/* Barra decorativa */}
          <Box
            sx={{
              height: 4,
              background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            }}
          />
        </Paper>
      </Box>
    </Slide>
  );
};

export default CookieModal;
