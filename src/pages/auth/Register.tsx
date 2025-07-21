import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Grid, Typography, Divider, Box, InputAdornment } from "@mui/material";
import { z } from "zod";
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
import { showToast } from "../../stores/toast";
import { AiFillCloseSquare } from "react-icons/ai";
import { FaCheckSquare } from "react-icons/fa";

const passwordRequirements = [
  {
    label: "Mínimo de 8 caracteres",
    test: (value: string) => value.length >= 8,
  },
  {
    label: "Letra minúsculas (a-z) e maiúsculas (A-Z)",
    test: (value: string) => /[a-zA-Z]/.test(value),
  },
  {
    label: "Pelo menos um número",
    test: (value: string) => /\d/.test(value),
  },
  {
    label: "Pelo menos um símbolo",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
];

const registerSchema = z
  .object({
    personType: z.enum(["fisica", "juridica"], {
      required_error: "Selecione o tipo de pessoa",
    }),
    document: z.string().min(1, "Documento é obrigatório"),
    fullName: z.string().min(3, "Nome completo é obrigatório"),
    email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
    password: z
      .string()
      .min(8, "A senha deve ter pelo menos 8 caracteres")
      .refine((val) => /[A-Z]/.test(val), {
        message: "A senha deve ter ao menos uma letra maiúscula",
      })
      .refine((val) => /[a-z]/.test(val), {
        message: "A senha deve ter ao menos uma letra minúscula",
      })
      .refine((val) => /\d/.test(val), { message: "A senha deve ter ao menos um número" })
      .refine((val) => /[^A-Za-z0-9]/.test(val), {
        message: "A senha deve ter ao menos um símbolo",
      }),
    confirmPassword: z.string().min(8, "A confirmação de senha é obrigatória"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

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

  // Form submission handler
  const onSubmit = async (data: RegisterFormData) => {
    try {
      await dispatch(
        registerUser({
          email: data.email,
          password: data.password,
          name: data.fullName,
          document: data.document,
        })
      ).unwrap();
      navigate("/dashboard");
    } catch (error) {
      dispatch(
        showToast({
          message: "Erro ao criar conta. Tente novamente.",
          severity: "error",
        })
      );
    }
  };

  const documentMask = useMask({
    pattern: personType === "fisica" ? "999.999.999-99" : "99.999.999/9999-99",
    placeholder: personType === "fisica" ? "xxx.xxx.xxx-xx" : "xx.xxx.xxx/xxxx-xx",
    keepMask: true,
  });

  useEffect(() => {
    setValue("document", "");
    setValue("fullName", "");
    documentMask.setValue("");
  }, [personType]);

  useEffect(() => {
    console.log(isValid);
  }, [isValid]);

  return (
    <Grid
      sx={{
        height: "100vh",
        display: "flex",
        width: "100%",
        backgroundImage:
          "url('https://img.freepik.com/fotos-gratis/aproxime-se-das-pessoas-que-trabalham-em-casa_23-2149173381.jpg?semt=ais_hybrid&w=740')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        justifyContent: "flex-end",
      }}
    >
      <Grid
        sx={{
          backgroundColor: "white",
          width: "65%",
          height: "100%",
          padding: "2rem 5%",
          borderRadius: "15px 0 15px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          maxWidth: "70rem",
        }}
      >
        <Grid container alignItems={"center"}>
          <Grid size={6}>
            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
                fontSize: "1.75rem",
                color: "primary.dark",
                fontWeight: 600,
                mb: 1,
              }}
            >
              Bem-vindo(a) ao <br /> Leads Negócios!
            </Typography>
          </Grid>

          <Grid size={6}>
            <Typography
              sx={{
                textAlign: "center",
                fontSize: "1rem",
              }}
            >
              Crie sua conta e aproveite!
            </Typography>
          </Grid>
        </Grid>

        <Grid container justifyContent="space-between" alignItems="center">
          <Grid size={6} onClick={() => setValue("personType", "fisica")}>
            <AuthTabPanel active={personType === "fisica"}>
              <Typography>Pessoa física</Typography>
            </AuthTabPanel>
          </Grid>

          <Grid size={6} onClick={() => setValue("personType", "juridica")}>
            <AuthTabPanel active={personType === "juridica"}>
              <Typography>Pessoa jurídica</Typography>
            </AuthTabPanel>
          </Grid>
        </Grid>

        <AuthFormContainer>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container columnSpacing={2}>
              <Grid
                size={6}
                sx={{
                  mb: 1,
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
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid
                size={6}
                sx={{
                  mb: 1,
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
                  sx={{ mb: 2 }}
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
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid
                size={6}
                sx={{
                  mb: 2,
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
                        }}
                      >
                        {passed ? <FaCheckSquare /> : <AiFillCloseSquare />} {req.label}
                      </Typography>
                    );
                  })}
                </Box>
              </Grid>

              <Grid
                size={6}
                sx={{
                  mb: 2,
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
              </Grid>

              <Grid size={12}>
                <ConfirmButton
                  isDisabled={isSubmitting || !isValid}
                  text={isSubmitting ? "Criando..." : "Criar conta"}
                />
              </Grid>
            </Grid>
          </form>
          <Box mt={3} textAlign="center">
            <Typography variant="caption" sx={{ color: "primary.main" }}>
              Ao se registrar, você confirma que aceita os{" "}
              <Link to="#" style={{ color: "#1976d2" }}>
                Termos de Uso
              </Link>{" "}
              e as{" "}
              <Link to="#" style={{ color: "#1976d2" }}>
                Políticas de Privacidade
              </Link>{" "}
              do Leads Negócios.
            </Typography>
          </Box>
          <Box mt={3} display="flex" alignItems="center">
            <Divider sx={{ flex: 1 }} />
            <Typography variant="body2" sx={{ mx: 2 }}>
              ou
            </Typography>
            <Divider sx={{ flex: 1 }} />
          </Box>
          <Box mt={3} textAlign="center">
            <GoogleButton />
          </Box>
          <Box mt={2} textAlign="center">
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
