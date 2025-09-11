import {
  alpha,
  Box,
  Button,
  Divider,
  Grid,
  Paper,
  Typography,
} from "@mui/material";
import type { CustomPalette } from "../../theme/palette";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLabel, AuthTextField } from "../../components/auth/styles";
import { Link } from "react-router-dom";
import { AuthRoutes } from "../../router/authRoutes";
import logo from "@/assets/imgs/logos/new-logo-nobg.png";
import { CgArrowRightR } from "react-icons/cg";
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../stores";
import { forgotPassword, resetPassword } from "../../stores/auth/authActions";
import { showToast, ToastSeverity } from "../../stores/toast";

const forgotPasswordSchema = z.object({
  email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
});

const resetPasswordSchema = z.object({
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres"),
  password_confirmation: z.string().min(8, "A confirmação deve ter pelo menos 8 caracteres"),
}).refine((data) => data.password === data.password_confirmation, {
  message: "As senhas não coincidem",
  path: ["password_confirmation"],
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export default function ForgotPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isResetMode, setIsResetMode] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);
  const dispatch = useAppDispatch();

  // Verificar se há parâmetros na URL para modo de reset
  useEffect(() => {
    const email = searchParams.get('email');
    const token = searchParams.get('token');

    if (email && token) {
      setIsResetMode(true);
      setUserInfo({ email });
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    getValues,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const {
    register: registerReset,
    handleSubmit: handleSubmitReset,
    formState: { errors: errorsReset, isSubmitting: isSubmittingReset },
    watch: watchReset,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      password_confirmation: "",
    },
  });

  const emailValue = watch("email");
  const isEmailFilled = emailValue?.trim() !== "";

  const passwordValue = watchReset("password");
  const confirmPasswordValue = watchReset("password_confirmation");
  const isPasswordFilled = passwordValue?.trim() !== "" && confirmPasswordValue?.trim() !== "";

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      await dispatch(forgotPassword(data)).unwrap();
      setIsSubmitted(true);
      dispatch(
        showToast({
          message: "Email de recuperação enviado com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
    } catch (error: any) {
      let errorMessage = "Erro ao enviar email de recuperação";

      if (error?.status === 422) {
        errorMessage = "Email não encontrado ou inválido";
      } else if (error?.status >= 500) {
        errorMessage = "Erro no servidor. Tente novamente.";
      } else if (!error?.status) {
        errorMessage = "Erro de conexão. Verifique sua internet.";
      }

      dispatch(
        showToast({
          message: errorMessage,
          severity: ToastSeverity.Error,
        })
      );
    }
  };

  const onSubmitReset = async (data: ResetPasswordFormData) => {
    try {
      const email = searchParams.get('email');
      const token = searchParams.get('token');

      if (!email || !token) {
        dispatch(
          showToast({
            message: "Parâmetros inválidos. Tente novamente.",
            severity: ToastSeverity.Error,
          })
        );
        return;
      }

      await dispatch(resetPassword({
        email,
        token,
        password: data.password,
        password_confirmation: data.password_confirmation,
      })).unwrap();

      dispatch(
        showToast({
          message: "Senha redefinida com sucesso!",
          severity: ToastSeverity.Success,
        })
      );

      setTimeout(() => {
        navigate(AuthRoutes.LOGIN);
      }, 2000);

    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao redefinir senha.",
          severity: ToastSeverity.Error,
        })
      );
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(onSubmit)(e);
  };

  const handleFormSubmitReset = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmitReset(onSubmitReset)(e);
  };

  return (
    <Grid
      sx={{
        height: "100vh",
        display: "flex",
        width: "100%",
        flexDirection: { xs: "column", md: "row" },
      }}
    >
      <Grid
        sx={{
          backgroundColor: "white",
          width: { xs: "100%", md: "50%", lg: "30%" },
          height: { xs: "60%", md: "100%" },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: { xs: 2, sm: 0 },
        }}
      >
        <Paper
          sx={{
            width: { xs: "90%", sm: "80%", md: "70%" },
            borderRadius: "20px",
            boxShadow: (theme) =>
              `0 3px 8px ${alpha((theme.palette as CustomPalette).primary.dark, 0.3)}`,
            paddingY: { xs: 3, sm: 4 },
            paddingX: { xs: 3, sm: 6 },
            backgroundColor: (theme) => (theme.palette as CustomPalette).blue[200],
            border: (theme) =>
              `1px solid ${alpha((theme.palette as CustomPalette).primary.main, 0.4)}`,
          }}
        >
          <Grid
            container
            sx={{
              alignItems: "center",
              width: "100%",
              flexDirection: "column",
              textAlign: "center",
            }}
          >
            <Grid size={12}>
              <Box
                sx={{
                  width: { xs: "120px", sm: "150px" },
                  height: "auto",
                  margin: "0 auto",
                  marginBottom: 2,
                }}
              >
                <img src={logo} alt="Logo" style={{ width: "100%", height: "100%" }} />
              </Box>
            </Grid>

            <Grid size={12}>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "1.2rem", sm: "1.5rem" },
                  color: (theme) => (theme.palette as CustomPalette).primary.main,
                }}
              >
                {isResetMode ? "Redefinir Senha" : "Esqueci minha senha"}
              </Typography>
            </Grid>
          </Grid>

          <Divider
            sx={{
              marginY: { xs: 2, sm: 4 },
            }}
          />

          {isResetMode ? (
            // Modo de reset de senha
            <>
              <Typography
                sx={{
                  fontSize: { xs: "1rem", sm: "1.2rem" },
                  color: (theme) => (theme.palette as CustomPalette).primary.main,
                  textAlign: "center",
                  fontWeight: "bold",
                  marginBottom: 1,
                }}
              >
                Digite sua nova senha
              </Typography>
              <Typography
                sx={{
                  textAlign: "center",
                  fontSize: { xs: "0.9rem", sm: "1rem" },
                  marginBottom: 4,
                }}
              >
                Para {userInfo?.name || 'o usuário'} ({userInfo?.email || searchParams.get('email')})
              </Typography>

              <form onSubmit={handleFormSubmitReset} noValidate>
                <Grid
                  container
                  sx={{
                    width: "100%",
                  }}
                >
                  <Grid size={12}>
                    <AuthLabel>Nova Senha</AuthLabel>
                    <AuthTextField
                      fullWidth
                      type="password"
                      variant="outlined"
                      {...registerReset("password")}
                      error={!!errorsReset.password}
                      sx={{
                        marginBottom: "1rem",
                      }}
                      placeholder="Digite sua nova senha"
                    />
                  </Grid>

                  <Grid size={12}>
                    <AuthLabel>Confirmar Senha</AuthLabel>
                    <AuthTextField
                      fullWidth
                      type="password"
                      variant="outlined"
                      {...registerReset("password_confirmation")}
                      error={!!errorsReset.password_confirmation}
                      sx={{
                        marginBottom: "1rem",
                      }}
                      placeholder="Confirme sua nova senha"
                    />
                  </Grid>

                  <Grid size={12}>
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      disabled={isSubmittingReset || !isPasswordFilled}
                      sx={{
                        py: { xs: 1.2, sm: 1.5 },
                        textTransform: "none",
                        fontSize: { xs: "0.9rem", sm: "1rem" },
                        borderRadius: "12px",
                        backgroundColor: (theme) => (theme.palette as CustomPalette).primary.main,
                        "&:disabled": {
                          backgroundColor: (theme) => theme.palette.grey[600],
                          color: "#fff",
                        },
                        color: "#fff",
                      }}
                      startIcon={<CgArrowRightR />}
                    >
                      {isSubmittingReset ? "Redefinindo..." : "Redefinir Senha"}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </>
          ) : (
            // Modo de solicitar email
            !isSubmitted ? (
              <>
                <Typography
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.2rem" },
                    color: (theme) => (theme.palette as CustomPalette).primary.main,
                    textAlign: "center",
                    fontWeight: "bold",
                    marginBottom: 1,
                  }}
                >
                  Recupere sua senha
                </Typography>
                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: { xs: "0.9rem", sm: "1rem" },
                    marginBottom: 4,
                  }}
                >
                  Digite seu email e enviaremos um link para redefinir sua senha.
                </Typography>

                <form onSubmit={handleFormSubmit} noValidate>
                  <Grid
                    container
                    sx={{
                      width: "100%",
                    }}
                  >
                    <Grid size={12}>
                      <AuthLabel>E-mail</AuthLabel>
                      <AuthTextField
                        fullWidth
                        variant="outlined"
                        {...register("email")}
                        error={!!errors.email}
                        sx={{
                          marginBottom: { xs: "0.5rem", sm: "1rem" },
                        }}
                        placeholder="exemplo@email.com.br"
                      />
                    </Grid>

                    <Grid size={12}>
                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={isSubmitting || !isEmailFilled}
                        sx={{
                          py: { xs: 1.2, sm: 1.5 },
                          textTransform: "none",
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          borderRadius: "12px",
                          backgroundColor: (theme) => (theme.palette as CustomPalette).primary.main,
                          "&:disabled": {
                            backgroundColor: (theme) => theme.palette.grey[600],
                            color: "#fff",
                          },
                          color: "#fff",
                        }}
                        startIcon={<CgArrowRightR />}
                      >
                        {isSubmitting ? "Enviando..." : "Enviar link de recuperação"}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </>
            ) : (
              <>
                <Typography
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.2rem" },
                    color: (theme) => (theme.palette as CustomPalette).primary.main,
                    textAlign: "center",
                    fontWeight: "bold",
                    marginBottom: 1,
                  }}
                >
                  Email enviado!
                </Typography>
                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: { xs: "0.9rem", sm: "1rem" },
                    marginBottom: 4,
                  }}
                >
                  Enviamos um link de recuperação para <strong>{getValues("email")}</strong>.
                  Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
                </Typography>

                <Grid size={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => setIsSubmitted(false)}
                    sx={{
                      py: { xs: 1.2, sm: 1.5 },
                      textTransform: "none",
                      fontSize: { xs: "0.9rem", sm: "1rem" },
                      borderRadius: "12px",
                      backgroundColor: (theme) => (theme.palette as CustomPalette).primary.main,
                      color: "#fff",
                    }}
                  >
                    Enviar outro email
                  </Button>
                </Grid>
              </>
            )
          )}

          <Typography
            sx={{
              textAlign: "center",
              marginTop: 2,
              fontSize: { xs: "0.9rem", sm: "1rem" },
            }}
          >
            Lembrou sua senha?{" "}
            <Link to={AuthRoutes.LOGIN} style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  color: (theme) => (theme.palette as CustomPalette).primary.main,
                  fontWeight: "bold",
                }}
              >
                Faça login
              </Typography>
            </Link>
          </Typography>
        </Paper>
      </Grid>
      <Grid
        sx={({ palette }) => ({
          width: { xs: "100%", md: "50%", lg: "70%" },
          height: { xs: "40%", md: "100%" },
          overflow: "hidden",
          borderRadius: { xs: "20px 20px 0 0", md: "20px 0 20px 0" },
          boxShadow: `0 0 12px ${alpha((palette as CustomPalette).primary.main, 0.2)}`,
          display: { xs: "block", md: "block" },
        })}
      >
        <img
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          src={
            "https://img.freepik.com/fotos-gratis/aproxime-se-das-pessoas-que-trabalham-em-casa_23-2149173381.jpg?semt=ais_hybrid&w=740"
          }
        />
      </Grid>
    </Grid>
  );
}
