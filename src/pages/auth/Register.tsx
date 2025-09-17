import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Grid,
  Typography,
  Divider,
  Box,
  InputAdornment,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthRoutes } from "../../router/authRoutes";
import {
  AuthTextField,
  AuthLabel,
  AuthTabPanel,
  AuthFormContainer,
} from "../../components/auth/styles";
import GoogleButton from "../../components/auth/buttons/GoogleButton";
import ConfirmButton from "../../components/auth/buttons/ConfirmButton";
import { useMask } from "../../hooks/useMask";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useAppDispatch } from "../../stores";
import { registerUser } from "../../stores/auth/authActions";
import { showToast, ToastSeverity } from "../../stores/toast";
import { AiFillCloseSquare } from "react-icons/ai";
import { FaCheckSquare } from "react-icons/fa";
import {
  passwordRequirements,
  registerSchema,
  type RegisterFormData,
} from "@/schemas/auth/register";
import { validateDocument } from "@/utils/document-validation";
import { DashboardRoutes } from "@/router/dashboardRoutes";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      personType: "fisica",
      document: "",
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "all",
  });

  const personType = watch("personType");
  const passwordValue = watch("password");
  const documentValue = watch("document");

  // Form submission handler
  const onSubmit = async (data: RegisterFormData) => {
    try {
      const result = await dispatch(
        registerUser({
          email: data.email,
          password: data.password,
          name: data.fullName,
          document: data.document,
        })
      ).unwrap();

      if (result.email_verification_required) {
        navigate(AuthRoutes.EMAIL_VERIFICATION);
      } else {
        navigate(DashboardRoutes.DASHBOARD_HOME);
      }
    } catch (error: any) {
      let errorMessage = "Erro ao criar conta. Tente novamente.";

      if (error?.status === 422) {
        // Erros de validação
        if (error?.data?.errors && Array.isArray(error.data.errors)) {
          const firstError = error.data.errors[0];
          errorMessage = firstError.message || "Dados inválidos. Verifique os campos.";
        } else if (error?.data?.message) {
          errorMessage = error.data.message;
        } else {
          errorMessage = "Dados inválidos. Verifique os campos.";
        }
      } else if (error?.status === 400) {
        errorMessage = error?.data?.message || "Dados inválidos. Verifique os campos.";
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

  const documentMask = useMask({
    pattern: personType === "fisica" ? "999.999.999-99" : "99.999.999/9999-99",
    placeholder: personType === "fisica" ? "xxx.xxx.xxx-xx" : "xx.xxx.xxx/xxxx-xx",
    // keepMask: true,
  });

  useEffect(() => {
    setValue("document", "");
    setValue("fullName", "");
    documentMask.setValue("");
  }, [personType]);

  useEffect(() => {
    console.log(isValid);
  }, [isValid]);

  useEffect(() => {
    const emailFromState = location.state?.email;
    if (emailFromState) {
      setValue("email", emailFromState);
    }
  }, [location.state, setValue]);

  return (
    <Grid
      sx={{
        minHeight: "100vh",
        display: "flex",
        width: "100%",
        backgroundImage: !isMobile
          ? "url('https://img.freepik.com/fotos-gratis/aproxime-se-das-pessoas-que-trabalham-em-casa_23-2149173381.jpg?semt=ais_hybrid&w=740')"
          : "none",
        backgroundColor: isMobile ? "white" : "transparent",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        justifyContent: isMobile ? "center" : "flex-end",
        alignItems: isMobile ? "center" : "stretch",
        padding: 0,
      }}
    >
      <Grid
        sx={{
          backgroundColor: isMobile ? "transparent" : "white",
          width: isMobile ? "100%" : "50%",
          maxWidth: isMobile ? "500px" : "45rem",
          minHeight: isMobile ? "auto" : "100vh",
          padding: isMobile ? "2rem 1rem" : "1.5rem 3%",
          borderRadius: isMobile ? "15px" : "15px 0 15px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: isMobile ? "flex-start" : "center",
          boxShadow: isMobile ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
          overflow: "auto",
        }}
      >
        {isMobile ? (
          <>
            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
                fontSize: "1.4rem",
                color: "secondary.dark",
                fontWeight: 600,
                mb: 0.5,
              }}
            >
              Bem-vindo(a) ao Leads Negócios!
            </Typography>
            <Typography
              sx={{
                textAlign: "center",
                fontSize: "0.9rem",
                mb: 2,
              }}
            >
              Crie sua conta e aproveite!
            </Typography>

            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box flex={1} onClick={() => setValue("personType", "fisica")}>
                <AuthTabPanel active={personType === "fisica"}>
                  <Typography fontSize="0.9rem">Pessoa física</Typography>
                </AuthTabPanel>
              </Box>
              <Box flex={1} onClick={() => setValue("personType", "juridica")}>
                <AuthTabPanel active={personType === "juridica"}>
                  <Typography fontSize="0.9rem">Empresa</Typography>
                </AuthTabPanel>
              </Box>
            </Box>
          </>
        ) : (
          <>
            <Grid container alignItems={"center"} spacing={2}>
              <Grid size={12}>
                <Typography
                  variant="h4"
                  sx={{
                    textAlign: "center",
                    fontSize: "1.75rem",
                    color: "secondary.dark",
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  Bem-vindo(a) ao Leads Negócios!
                </Typography>
                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: "1rem",
                    mb: 1,
                  }}
                >
                  Crie sua conta e aproveite!
                </Typography>
              </Grid>
            </Grid>

            <Grid container justifyContent="space-between" alignItems="center" spacing={1}>
              <Grid size={6} onClick={() => setValue("personType", "fisica")}>
                <AuthTabPanel active={personType === "fisica"}>
                  <Typography fontSize="1rem">Pessoa física</Typography>
                </AuthTabPanel>
              </Grid>
              <Grid size={6} onClick={() => setValue("personType", "juridica")}>
                <AuthTabPanel active={personType === "juridica"}>
                  <Typography fontSize="1rem">Empresa</Typography>
                </AuthTabPanel>
              </Grid>
            </Grid>
          </>
        )}

        <AuthFormContainer>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container columnSpacing={2} rowSpacing={0.5}>
              <Grid
                size={isMobile ? 12 : 6}
                sx={{
                  mb: 0.5,
                }}
              >
                <AuthLabel>{personType === "fisica" ? "CPF" : "CNPJ"}</AuthLabel>
                <AuthTextField
                  fullWidth
                  variant="outlined"
                  value={documentMask.maskedValue}
                  onChange={(e) => {
                    const result = documentMask.handleChange(e.target.value);
                    setValue("document", result.original);
                  }}
                  error={!!errors.document}
                  helperText={errors.document?.message}
                  placeholder={documentMask.placeholder}
                  sx={{ mb: 1 }}
                />
                {documentValue && documentValue.length > 0 && (
                  <Box mt={0.5} mb={1}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: validateDocument(documentValue, personType)
                          ? "success.main"
                          : "error.main",
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        fontSize: "0.75rem",
                      }}
                    >
                      {validateDocument(documentValue, personType) ? (
                        <>
                          <FaCheckSquare /> {personType === "fisica" ? "CPF válido" : "CNPJ válido"}
                        </>
                      ) : (
                        <>
                          <AiFillCloseSquare />{" "}
                          {personType === "fisica" ? "CPF inválido" : "CNPJ inválido"}
                        </>
                      )}
                    </Typography>
                  </Box>
                )}
              </Grid>

              <Grid
                size={isMobile ? 12 : 6}
                sx={{
                  mb: 0.5,
                }}
              >
                <AuthLabel>{personType === "fisica" ? "Nome completo*" : "Razão social"}</AuthLabel>
                <AuthTextField
                  fullWidth
                  variant="outlined"
                  {...register("fullName")}
                  error={!!errors.fullName}
                  helperText={
                    personType === "fisica"
                      ? errors.fullName?.message
                      : "Razão social é obrigatória"
                  }
                  placeholder="Insira seu nome completo"
                  sx={{ mb: 1 }}
                />
              </Grid>

              <Grid size={12}>
                <AuthLabel>E-mail</AuthLabel>
                <AuthTextField
                  fullWidth
                  variant="outlined"
                  type="email"
                  {...register("email")}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  placeholder="exemplo@email.com.br"
                  sx={{ mb: 1 }}
                />
              </Grid>

              <Grid
                size={isMobile ? 12 : 6}
                sx={{
                  mb: 1,
                }}
              >
                <AuthLabel>Senha</AuthLabel>
                <AuthTextField
                  fullWidth
                  variant="outlined"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  error={!!errors.password}
                  placeholder="Mínimo de 8 caracteres"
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
                size={isMobile ? 12 : 6}
                sx={{
                  mb: 1,
                }}
              >
                <AuthLabel>Confirmar senha</AuthLabel>
                <AuthTextField
                  fullWidth
                  variant="outlined"
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword")}
                  error={!!errors.confirmPassword}
                  placeholder="Mínimo de 8 caracteres"
                  helperText={errors.confirmPassword?.message}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment
                          position="end"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          sx={{
                            cursor: "pointer",
                            color: "primary.main",
                          }}
                        >
                          {showConfirmPassword ? <IoMdEye size={25} /> : <IoMdEyeOff size={25} />}
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <Box mt={1}>
                  {passwordRequirements.map((req) => {
                    const passed = req.test(passwordValue || "");
                    return (
                      <Typography
                        key={req.label}
                        variant="body2"
                        sx={{
                          color: passed ? "success.main" : "error.main",
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          fontSize: isMobile ? "0.7rem" : "0.875rem",
                        }}
                      >
                        {passed ? <FaCheckSquare /> : <AiFillCloseSquare />} {req.label}
                      </Typography>
                    );
                  })}
                </Box>
              </Grid>

              <Grid size={12}>
                <ConfirmButton
                  isDisabled={isSubmitting || !isValid}
                  text={isSubmitting ? "Criando..." : "Criar conta"}
                />
              </Grid>
            </Grid>
          </form>
          <Box mt={2} textAlign="center">
            <Typography
              variant="caption"
              sx={{ color: "primary.main", fontSize: isMobile ? "0.7rem" : "0.75rem" }}
            >
              Ao se registrar, você confirma que aceita os{" "}
              <Link to={DashboardRoutes.TERMS_OF_SERVICE} style={{ color: "#1976d2" }}>
                Termos de Uso
              </Link>{" "}
              e as{" "}
              <Link to={DashboardRoutes.PRIVACY_POLICY} style={{ color: "#1976d2" }}>
                Políticas de Privacidade
              </Link>{" "}
              do Leads Negócios.
            </Typography>
          </Box>
          <Box mt={2} display="flex" alignItems="center">
            <Divider sx={{ flex: 1 }} />
            <Typography variant="body2" sx={{ mx: 2 }}>
              ou
            </Typography>
            <Divider sx={{ flex: 1 }} />
          </Box>
          <Box mt={2} textAlign="center">
            <GoogleButton />
          </Box>
          <Box mt={1} textAlign="center">
            <Typography variant="body2" mb={1}>
              Já tem uma conta?{" "}
              <Link to={AuthRoutes.LOGIN} style={{ textDecoration: "none" }}>
                <Typography component={"span"} color="primary.main" sx={{ fontWeight: "bold" }}>
                  Login
                </Typography>
              </Link>
            </Typography>
          </Box>{" "}
        </AuthFormContainer>
      </Grid>
    </Grid>
  );
}
