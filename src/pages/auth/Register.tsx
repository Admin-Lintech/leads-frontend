import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Grid,
  Typography,
  Divider,
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
  Box,
} from "@mui/material";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthRoutes } from "../../router/authRoutes";
import { AuthTextField, AuthLabel } from "../../components/auth/styles";
import { FcGoogle } from "react-icons/fc";
import GoogleButton from "../../components/auth/buttons/GoogleButton";

// Define validation schema with Zod
const registerSchema = z
  .object({
    personType: z.enum(["fisica", "juridica"], {
      required_error: "Selecione o tipo de pessoa",
    }),
    document: z.string().min(1, "Documento é obrigatório"),
    fullName: z.string().min(3, "Nome completo é obrigatório"),
    email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
    password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres"),
    confirmPassword: z.string().min(8, "A confirmação de senha é obrigatória"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

// Type inference from schema
type RegisterFormData = z.infer<typeof registerSchema>;

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Initialize React Hook Form with Zod validation
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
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
  });

  const personType = watch("personType");

  // Form submission handler
  const onSubmit = async (data: RegisterFormData) => {
    try {
      console.log("Form data:", data);
      // Add your registration API call here
      // await registerApi(data);
      // navigate(AuthRoutes.LOGIN);
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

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
          padding: "1rem 10%",
          borderRadius: "15px 0 15px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Typography
          variant="h5"
          component="h1"
          sx={{
            textAlign: "start",
            fontWeight: 600,
            color: "primary.dark",
            mb: 1.5,
          }}
        >
          Criar conta
        </Typography>

        <Divider sx={{ mb: 3 }} />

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
          Bem-vindo(a) ao Leads Negócios!
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            fontSize: "1rem",
            marginBottom: 4,
          }}
        >
          Crie sua conta e aproveite!
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Box mb={3}>
            <RadioGroup
              row
              name="personType"
              value={personType}
              onChange={(e) => setValue("personType", e.target.value as "fisica" | "juridica")}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                mb: 2,
              }}
            >
              <FormControlLabel
                value="fisica"
                control={
                  <Radio
                    sx={{
                      color: "primary.main",
                      "&.Mui-checked": { color: "primary.main" },
                    }}
                  />
                }
                label="Pessoa física"
              />
              <FormControlLabel
                value="juridica"
                control={
                  <Radio
                    sx={{
                      color: "primary.main",
                      "&.Mui-checked": { color: "primary.main" },
                    }}
                  />
                }
                label="Pessoa jurídica"
              />
            </RadioGroup>
          </Box>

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
                {...register("document")}
                error={!!errors.document}
                helperText={errors.document?.message}
                placeholder={personType === "fisica" ? "xxx.xxx.xxx-xx" : "xx.xxx.xxx/xxxx-xx"}
                sx={{ mb: 2 }}
              />
            </Grid>

            <Grid
              size={6}
              sx={{
                mb: 1,
              }}
            >
              <AuthLabel>Nome completo*</AuthLabel>
              <AuthTextField
                fullWidth
                variant="outlined"
                {...register("fullName")}
                error={!!errors.fullName}
                helperText={errors.fullName?.message}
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
                helperText={errors.password?.message}
                placeholder="Mínimo de 8 caracteres"
                sx={{ mb: 2 }}
              />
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
                helperText={errors.confirmPassword?.message}
                placeholder="Mínimo de 8 caracteres"
                sx={{ mb: 2 }}
              />
            </Grid>

            <Grid size={12}>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={isSubmitting}
                sx={{
                  py: 1.5,
                  textTransform: "none",
                  fontSize: "1rem",
                  borderRadius: "8px",
                  backgroundColor: "primary.main",
                }}
              >
                {isSubmitting ? "Processando..." : "Criar conta"}
              </Button>
            </Grid>
          </Grid>
        </form>

        <Box mt={2} textAlign="center">
          <Typography variant="body2" mb={1}>
            Já tem uma conta?{" "}
            <Link to={AuthRoutes.LOGIN} style={{ textDecoration: "none" }}>
              <Typography component={"span"} color="primary.main" sx={{ fontWeight: "bold" }}>
                Login
              </Typography>
            </Link>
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
      </Grid>
    </Grid>
  );
}
