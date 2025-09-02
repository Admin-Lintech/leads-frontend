import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Grid,
  Typography,
  Box,
  Button,
  CircularProgress,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { MdEmail, MdRefresh } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "../../stores";
import { sendVerificationCode, verifyEmailCode } from "../../stores/auth/authActions";
import { showToast, ToastSeverity } from "../../stores/toast";
import { DashboardRoutes } from "../../router/dashboardRoutes";
import { AuthFormContainer, AuthLabel } from "../../components/auth/styles";
import CodeInput from "../../components/auth/CodeInput";

export default function EmailVerification() {
  const [timeLeft, setTimeLeft] = useState(0);
  const [canResend, setCanResend] = useState(true);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const {
    user,
    isVerificationLoading,
    verificationError,
    lastCodeSentAt,
    emailVerificationRequired,
  } = useAppSelector((state) => state.auth);

  // Redirecionar se não precisar de verificação
  useEffect(() => {
    if (!emailVerificationRequired && user?.email_verified_at) {
      navigate(DashboardRoutes.DASHBOARD_HOME);
    }
  }, [emailVerificationRequired, user]);

  // Timer para reenvio de código (ponto de discussão, de quanto em quanto tempo pode reenviar o codigo ?a cada 1, 2, 5 minutos ?)
  useEffect(() => {
    if (lastCodeSentAt) {
      const sentTime = lastCodeSentAt.getTime();
      const now = new Date().getTime();
      const elapsed = Math.floor((now - sentTime) / 1000);
      const remaining = Math.max(0, 60 - elapsed);

      setTimeLeft(remaining);
      setCanResend(remaining === 0);

      if (remaining > 0) {
        const timer = setInterval(() => {
          setTimeLeft((prev) => {
            if (prev <= 1) {
              setCanResend(true);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        return () => clearInterval(timer);
      }
    }
  }, [lastCodeSentAt]);

  const handleCodeComplete = async (enteredCode: string) => {
    try {
      await dispatch(verifyEmailCode(enteredCode)).unwrap();

      dispatch(
        showToast({
          message: "Email verificado com sucesso!",
          severity: ToastSeverity.Success,
        })
      );

      navigate(DashboardRoutes.DASHBOARD_HOME);
    } catch (error: any) {
      dispatch(
        showToast({
          message: error?.message || "Código inválido. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );

      throw error;
    }
  };

  const handleResendCode = async () => {
    if (!canResend) return;

    try {
      await dispatch(sendVerificationCode()).unwrap();

      dispatch(
        showToast({
          message: "Novo código enviado para seu email!",
          severity: ToastSeverity.Success,
        })
      );
    } catch (error: any) {
      const errorMessage = error?.message || "Erro ao enviar código. Tente novamente.";

      dispatch(
        showToast({
          message: errorMessage,
          severity: ToastSeverity.Error,
        })
      );
    }
  };

  if (!user) {
    return null;
  }

  return (
    <Grid
      sx={{
        minHeight: "100vh",
        display: "flex",
        width: "100%",
        backgroundImage: !isMobile
          ? "url('https://img.freepik.com/fotos-gratis/aproxime-se-das-pessoas-que-trabalham-em-casa_23-2149173381.jpg?semt=ais_hybrid&w=740')"
          : "none",
        backgroundColor: isMobile ? "#f5f5f5" : "transparent",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        justifyContent: isMobile ? "center" : "flex-end",
        alignItems: isMobile ? "center" : "stretch",
        padding: isMobile ? 2 : 0,
      }}
    >
      <Grid
        sx={{
          backgroundColor: "white",
          width: isMobile ? "100%" : "50%",
          maxWidth: isMobile ? "400px" : "500px",
          padding: isMobile ? 3 : 4,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          borderRadius: isMobile ? "12px" : "0",
          boxShadow: isMobile ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
        }}
      >
        {/* Header */}
        <Box textAlign="center" mb={4}>
          <Box
            sx={{
              backgroundColor: "primary.main",
              borderRadius: "50%",
              width: 80,
              height: 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              mb: 2,
            }}
          >
            <MdEmail size={40} color="white" />
          </Box>

          <Typography variant="h4" fontWeight="bold" color="primary.main" gutterBottom>
            Confirme seu Email
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Enviamos um código de 6 dígitos para:
          </Typography>

          <Typography variant="body1" fontWeight="bold" color="primary.main">
            {user.email}
          </Typography>
        </Box>

        <AuthFormContainer>
          <Box textAlign="center">
            <AuthLabel>Digite o código de verificação</AuthLabel>

            <Box my={3}>
              <CodeInput
                length={6}
                onComplete={handleCodeComplete}
                error={!!verificationError}
                disabled={isVerificationLoading}
              />
            </Box>

            {/* Resend Code Button */}
            <Box mt={3}>
              <Button
                variant="text"
                onClick={handleResendCode}
                disabled={!canResend || isVerificationLoading}
                startIcon={isVerificationLoading ? <CircularProgress size={16} /> : <MdRefresh />}
                sx={{
                  textTransform: "none",
                  color: canResend ? "primary.main" : "text.disabled",
                }}
              >
                {canResend ? "Reenviar código" : `Reenviar em ${timeLeft}s`}
              </Button>
            </Box>

            {/* Instructions */}
            <Box mt={3}>
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Não recebeu o código? Verifique sua caixa de spam ou{" "}
                <Button
                  variant="text"
                  size="small"
                  onClick={handleResendCode}
                  disabled={!canResend}
                  sx={{
                    textTransform: "none",
                    padding: 0,
                    minWidth: "auto",
                    verticalAlign: "baseline",
                  }}
                >
                  solicite um novo
                </Button>
              </Typography>
            </Box>

            {/* Expiration Notice */}
            <Box mt={2}>
              <Typography
                variant="caption"
                color="text.secondary"
                textAlign="center"
                display="block"
              >
                O código expira em 30 minutos
              </Typography>
            </Box>
          </Box>
        </AuthFormContainer>
      </Grid>
    </Grid>
  );
}
