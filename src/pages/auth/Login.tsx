import {
  alpha,
  Box,
  Button,
  Divider,
  Grid,
  InputAdornment,
  Paper,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import type { CustomPalette } from "../../theme/palette";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLabel, AuthTextField } from "../../components/auth/styles";
import { Link, useNavigate } from "react-router-dom";
import { AuthRoutes } from "../../router/authRoutes";
/* import logo from "../../assets/imgs/logo.svg"; */
/* import logo from "@/assets/imgs/logos/logo-biozora-nobg.png"; */
import logo from "@/assets/imgs/logos/new-logo-nobg.png";
import GoogleButton from "../../components/auth/buttons/GoogleButton";
import { CgArrowRightR } from "react-icons/cg";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../stores";
import { loginUser } from "../../stores/auth/authActions";
import { showToast, ToastSeverity } from "../../stores/toast";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { DashboardRoutes } from "../../router/dashboardRoutes";

const loginSchema = z.object({
  email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
  const [areFieldsFilled, setAreFieldsFilled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { isAuthenticated, emailVerificationRequired } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      if (emailVerificationRequired) {
        navigate(AuthRoutes.EMAIL_VERIFICATION);
      } else {
        navigate(DashboardRoutes.DASHBOARD_HOME);
      }
    }
  }, [isAuthenticated, emailVerificationRequired, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  watch((data) => {
    const emailFilled = data.email?.trim() !== "";
    const passwordFilled = data.password?.trim() !== "";
    const bothFilled = emailFilled && passwordFilled;
    // console.log("Campos preenchidos:", { emailFilled, passwordFilled, bothFilled });
    setAreFieldsFilled(bothFilled);
  });

  // Form submission handler
  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await dispatch(loginUser(data)).unwrap();

      if (result.email_verification_required) {
        navigate(AuthRoutes.EMAIL_VERIFICATION);
      } else {
        navigate(DashboardRoutes.DASHBOARD_HOME);
      }
    } catch (error: any) {
      let errorMessage = "Credenciais inválidas";

      if (error?.status === 400) {
        // Credenciais inválidas ou outros erros específicos
        if (error?.data?.credentials && Array.isArray(error.data.credentials)) {
          errorMessage = error.data.credentials[0] || "Email ou senha incorretos";
        } else if (error?.data?.message) {
          errorMessage = error.data.message;
        } else {
          errorMessage = "Email ou senha incorretos";
        }
      } else if (error?.status === 422) {
        errorMessage = "Dados inválidos";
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

  // wrapper para previnir redirecionamento
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(onSubmit)(e);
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
          height: { xs: "auto", md: "100%" },
          minHeight: { xs: "100vh", md: "auto" },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: { xs: 2, md: 0 },
        }}
      >
        <Paper
          sx={{
            width: { xs: "100%", md: "70%" },
            borderRadius: "20px",
            boxShadow: (theme) => ({
              md: `0 3px 8px ${alpha((theme.palette as CustomPalette).secondary.dark, 0.3)}`,
            }),
            paddingY: { xs: 3, md: 4 },
            paddingX: { xs: 2, md: 6 },
            backgroundColor: (theme) => ({ md: (theme.palette as CustomPalette).blue[200] }),
            border: (theme) => ({
              md: `1px solid ${alpha((theme.palette as CustomPalette).primary.main, 0.4)}`,
            }),
          }}
          elevation={theme.breakpoints.down("md") ? 0 : 1}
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
                  width: { xs: "120px", md: "150px" },
                  height: "auto",
                  margin: "0 auto",
                  marginBottom: { xs: 1.5, md: 2 },
                }}
              >
                <img src={logo} alt="Login Icon" style={{ width: "100%", height: "100%" }} />
              </Box>
            </Grid>

            <Grid size={12}>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "1.3rem", md: "1.5rem" },
                  color: (theme) => (theme.palette as CustomPalette).primary.main,
                }}
              >
                Login
              </Typography>
            </Grid>
          </Grid>

          <Divider
            sx={{
              marginY: { xs: 3, md: 4 },
            }}
          />

          <Typography
            sx={{
              fontSize: { xs: "1.1rem", md: "1.2rem" },
              color: (theme) => (theme.palette as CustomPalette).primary.main,
              textAlign: "center",
              fontWeight: "bold",
              marginBottom: 1,
            }}
          >
            Bem-vindo(a) ao Leads Negócios!
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              fontSize: { xs: "0.9rem", md: "1rem" },
              marginBottom: { xs: 3, md: 4 },
            }}
          >
            Encontre os melhores prestadores de serviço perto de você. Faça login e comece agora!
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
                    marginBottom: "1rem",
                  }}
                  placeholder="exemplo@email.com.br"
                />
              </Grid>
              <Grid size={12}>
                <AuthLabel>Senha</AuthLabel>
                <AuthTextField
                  fullWidth
                  type={showPassword ? "text" : "password"}
                  variant="outlined"
                  {...register("password")}
                  error={!!errors.password}
                  sx={{
                    marginBottom: isMobile ? "0.3rem" : "0.5rem",
                  }}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment
                          position="end"
                          onClick={() => setShowPassword(!showPassword)}
                          sx={{
                            cursor: "pointer",
                            color: "primary.main",
                          }}
                        >
                          {showPassword ? <IoMdEye size={25} /> : <IoMdEyeOff size={25} />}
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              </Grid>
              <Grid
                size={12}
                sx={{
                  marginBottom: "1rem",
                }}
              >
                <Link
                  to={AuthRoutes.FORGOT_PASSWORD}
                  style={{ textDecoration: "none", width: "fit-content", display: "block" }}
                >
                  <Typography
                    color="secondary.dark"
                    variant="body2"
                    sx={{
                      width: "fit-content",
                    }}
                  >
                    Esqueci minha senha
                  </Typography>
                </Link>
              </Grid>

              <Grid size={12}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isSubmitting || !areFieldsFilled}
                  sx={{
                    py: 1.5,
                    textTransform: "none",
                    fontSize: "1rem",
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
                  {isSubmitting ? "Processando..." : "Entrar"}
                </Button>
              </Grid>
            </Grid>
          </form>

          <Grid
            container
            spacing={2}
            sx={{
              alignItems: "center",
              marginY: "2rem",
              position: "relative",
            }}
          >
            <Grid size={12}>
              <Divider />
            </Grid>
            <Grid
              sx={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: (theme) => (theme.palette as CustomPalette).blue[200],
                padding: "0 0.6rem",
              }}
            >
              <Typography
                sx={{
                  textAlign: "center",
                }}
              >
                ou
              </Typography>
            </Grid>
          </Grid>

          <Box
            sx={{
              mb: 2,
            }}
          >
            <GoogleButton />
          </Box>

          <Typography
            sx={{
              textAlign: "center",
            }}
          >
            Não tem uma conta?{" "}
            <Link to={AuthRoutes.REGISTER} style={{ textDecoration: "none" }}>
              <Typography
                component="span"
                sx={{
                  color: (theme) => (theme.palette as CustomPalette).primary.main,
                  fontWeight: "bold",
                }}
              >
                Cadastre-se agora
              </Typography>
            </Link>
          </Typography>
        </Paper>
      </Grid>
      <Grid
        sx={({ palette }) => ({
          width: { base: "50%", lg: "70%" },
          height: "100%",
          overflow: "hidden",
          borderRadius: "20px 0 20px 0",
          boxShadow: `0 0 12px ${alpha((palette as CustomPalette).primary.main, 0.2)}`,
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
