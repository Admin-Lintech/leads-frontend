import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import { Block, Email } from "@mui/icons-material";
import { useAppDispatch } from "@/stores";
import { logout } from "@/stores/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function UserBlocked() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        bgcolor: "#F5F7FA",
        p: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 600,
          width: "100%",
          textAlign: "center",
          borderRadius: "18px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
          border: "1px solid #B0C7E6",
        }}
      >
        <CardContent sx={{ p: 6 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                backgroundColor: "#FFE6E6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Block
                sx={{
                  fontSize: "4rem",
                  color: "#D32F2F",
                }}
              />
            </Box>
          </Box>

          <Typography
            variant="h4"
            component="h1"
            sx={{
              color: "#001A3D",
              fontWeight: 700,
              mb: 2,
              fontSize: "2rem",
            }}
          >
            Conta Bloqueada
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#00214E",
              mb: 4,
              fontSize: "1.125rem",
              lineHeight: 1.6,
            }}
          >
            Sua conta foi temporariamente bloqueada. Isso pode ter ocorrido devido a
            violações dos nossos termos de uso ou por medidas de segurança.
          </Typography>

          <Box
            sx={{
              backgroundColor: "#E6F2FF",
              borderRadius: "12px",
              p: 3,
              mb: 4,
              border: "1px solid #B0C7E6",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: "#00214E",
                fontSize: "1rem",
                lineHeight: 1.6,
                textAlign: "left",
              }}
            >
              <strong>O que fazer agora?</strong>
              <br />
              <br />
              • Entre em contato com nosso suporte através do email{" "}
              <a
                href="mailto:suporte@lintech.com.br"
                style={{
                  color: "#004AAD",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                suporte@lintech.com.br
              </a>
              <br />
              • Explique sua situação e solicite a revisão da sua conta
              <br />
              • Nossa equipe analisará seu caso em até 48 horas úteis
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              startIcon={<Email />}
              href="mailto:suporte@lintech.com.br"
              sx={{
                backgroundColor: "#004AAD",
                color: "#FFFFFF",
                fontWeight: 600,
                fontSize: "16px",
                padding: "12px 32px",
                borderRadius: "8px",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#003A8C",
                },
              }}
            >
              Entrar em Contato
            </Button>

            <Button
              variant="outlined"
              onClick={handleLogout}
              sx={{
                borderColor: "#004AAD",
                color: "#004AAD",
                fontWeight: 600,
                fontSize: "16px",
                padding: "12px 32px",
                borderRadius: "8px",
                textTransform: "none",
                "&:hover": {
                  borderColor: "#003A8C",
                  backgroundColor: "rgba(0, 74, 173, 0.04)",
                },
              }}
            >
              Sair
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
