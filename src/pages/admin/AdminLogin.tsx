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
import { useNavigate } from "react-router-dom";
import { AdminRoutes } from "../../router/adminRoutes";
import logo from "@/assets/imgs/logos/new-logo-nobg.png";
import adminAccessIllustration from "@/assets/imgs/pages/admin-access-ilustration.jpg";
import { CgArrowRightR } from "react-icons/cg";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../stores";
import { loginAdmin } from "../../stores/admin/adminActions";
import { showToast, ToastSeverity } from "../../stores/toast";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const loginSchema = z.object({
  email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const AdminLogin: React.FC = () => {
  const [areFieldsFilled, setAreFieldsFilled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { isAuthenticated } = useAppSelector((state) => state.admin);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(AdminRoutes.DASHBOARD);
    }
  }, [isAuthenticated, navigate]);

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
    setAreFieldsFilled(bothFilled);
  });

  // Form submission handler
  const onSubmit = async (data: LoginFormData) => {
    try {
      await dispatch(loginAdmin(data)).unwrap();
      navigate(AdminRoutes.DASHBOARD);
    } catch (error: any) {
      let errorMessage = "Credenciais inválidas";

      if (error?.status === 401) {
        errorMessage = "Email ou senha incorretos";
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
              md: `0 3px 8px ${alpha((theme.palette as CustomPalette).primary.dark, 0.3)}`,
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
                <img src={logo} alt="Login Admin Icon" style={{ width: "100%", height: "100%" }} />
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
                Login Administrativo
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
              textAlign: "center",
              fontSize: "1rem",
              marginBottom: 4,
            }}
          >
            Acesse o painel administrativo para gerenciar usuários e moderar denúncias.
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
                  placeholder="admin@leadnegocios.com"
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
                    marginBottom: "2rem",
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

          <Typography
            sx={{
              textAlign: "center",
              marginTop: 3,
              fontSize: "0.875rem",
              color: "text.secondary",
            }}
          >
            Acesso restrito a administradores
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
          src={adminAccessIllustration}
          alt="Admin Access Illustration"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Grid>
    </Grid>
  );
};

export default AdminLogin;