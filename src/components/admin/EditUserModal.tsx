import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  InputAdornment,
  Alert,
} from "@mui/material";
import { Close, Visibility, VisibilityOff } from "@mui/icons-material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const formatPhone = (value: string) => {
  const cleaned = value.replace(/\D/g, "");
  if (cleaned.length <= 10) {
    return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  }
  return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
};

interface User {
  id: number;
  name: string;
  email: string;
  status: string;
  credits: number;
  phone?: string | null;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  district?: string;
  complement?: string;
}

interface EditUserModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateUserData) => Promise<void>;
  user: User | null;
  loading?: boolean;
}

export interface UpdateUserData {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  district?: string;
  complement?: string;
  credits: number;
  status: string;
  password?: string;
  password_confirmation?: string;
}

const editUserSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postal_code: z.string().optional(),
  district: z.string().optional(),
  complement: z.string().optional(),
  credits: z.number().min(0, "Créditos não podem ser negativos"),
  status: z.enum(["ativo", "inativo"], {
    errorMap: () => ({ message: "Status deve ser ativo ou inativo" }),
  }),
  password: z.string().optional(),
  password_confirmation: z.string().optional(),
}).refine(
  (data) => {
    if (data.password && data.password.length > 0) {
      return data.password.length >= 8;
    }
    return true;
  },
  {
    message: "Senha deve ter no mínimo 8 caracteres",
    path: ["password"],
  }
).refine(
  (data) => {
    if (data.password && data.password.length > 0) {
      return data.password === data.password_confirmation;
    }
    return true;
  },
  {
    message: "As senhas não coincidem",
    path: ["password_confirmation"],
  }
);

type EditUserFormData = z.infer<typeof editUserSchema>;

const EditUserModal: React.FC<EditUserModalProps> = ({
  open,
  onClose,
  onSubmit,
  user,
  loading = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditUserFormData>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      country: "Brasil",
      postal_code: "",
      district: "",
      complement: "",
      credits: 0,
      status: "ativo",
      password: "",
      password_confirmation: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        country: user.country || "Brasil",
        postal_code: user.postal_code || "",
        district: user.district || "",
        complement: user.complement || "",
        credits: user.credits || 0,
        status: user.status as "ativo" | "inativo",
        password: "",
        password_confirmation: "",
      });
    }
  }, [user, reset]);

  const handleFormSubmit = async (data: EditUserFormData) => {
    try {
      const submitData: UpdateUserData = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
        city: data.city,
        state: data.state,
        country: data.country,
        postal_code: data.postal_code,
        district: data.district,
        complement: data.complement,
        credits: data.credits,
        status: data.status,
      };

      if (data.password && data.password.length > 0) {
        submitData.password = data.password;
        submitData.password_confirmation = data.password_confirmation;
      }

      await onSubmit(submitData);
      onClose();
    } catch (error) {
      console.error("Erro ao atualizar usuário:", error);
    }
  };

  const handleClose = () => {
    if (!isSubmitting && !loading) {
      reset();
      onClose();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxHeight: "90vh",
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="h6" component="div">
            Editar Usuário {user ? `#${user.id}` : ""}
          </Typography>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            disabled={isSubmitting || loading}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogContent dividers>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Informações Básicas */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Informações Básicas
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Nome *"
                      error={!!errors.name}
                      helperText={errors.name?.message}
                      disabled={isSubmitting || loading}
                    />
                  )}
                />
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Email *"
                      type="email"
                      error={!!errors.email}
                      helperText={errors.email?.message}
                      disabled={isSubmitting || loading}
                    />
                  )}
                />
                <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field: { onChange, value, ...field } }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Telefone"
                        value={formatPhone(value || "")}
                        onChange={(e) => onChange(e.target.value)}
                        disabled={isSubmitting || loading}
                        placeholder="(00) 00000-0000"
                      />
                    )}
                  />
                  <Controller
                    name="credits"
                    control={control}
                    render={({ field: { onChange, value, ...field } }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Créditos *"
                        type="number"
                        value={value}
                        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
                        error={!!errors.credits}
                        helperText={errors.credits?.message}
                        disabled={isSubmitting || loading}
                        inputProps={{ min: 0, step: 1 }}
                      />
                    )}
                  />
                </Box>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth error={!!errors.status}>
                      <InputLabel>Status *</InputLabel>
                      <Select
                        {...field}
                        label="Status *"
                        disabled={isSubmitting || loading}
                      >
                        <MenuItem value="ativo">Ativo</MenuItem>
                        <MenuItem value="inativo">Inativo</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                />
              </Box>
            </Box>

            {/* Alterar Senha */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Alterar Senha (Opcional)
              </Typography>
              <Alert severity="info" sx={{ mb: 2 }}>
                Deixe em branco se não quiser alterar a senha do usuário.
              </Alert>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Controller
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Nova Senha"
                      type={showPassword ? "text" : "password"}
                      error={!!errors.password}
                      helperText={errors.password?.message}
                      disabled={isSubmitting || loading}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                />
                <Controller
                  name="password_confirmation"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="Confirmar Nova Senha"
                      type={showPasswordConfirmation ? "text" : "password"}
                      error={!!errors.password_confirmation}
                      helperText={errors.password_confirmation?.message}
                      disabled={isSubmitting || loading}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                              edge="end"
                            >
                              {showPasswordConfirmation ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                />
              </Box>
            </Box>

            {/* Endereço */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Endereço
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
                  <Box sx={{ flex: 2 }}>
                    <Controller
                      name="address"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Endereço"
                          disabled={isSubmitting || loading}
                        />
                      )}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Controller
                      name="postal_code"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="CEP"
                          disabled={isSubmitting || loading}
                          placeholder="00000-000"
                        />
                      )}
                    />
                  </Box>
                </Box>
                <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
                  <Controller
                    name="district"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Bairro"
                        disabled={isSubmitting || loading}
                      />
                    )}
                  />
                  <Controller
                    name="complement"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Complemento"
                        disabled={isSubmitting || loading}
                      />
                    )}
                  />
                </Box>
                <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
                  <Controller
                    name="city"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Cidade"
                        disabled={isSubmitting || loading}
                      />
                    )}
                  />
                  <Controller
                    name="state"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Estado"
                        disabled={isSubmitting || loading}
                      />
                    )}
                  />
                </Box>
                <Controller
                  name="country"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      label="País"
                      disabled={isSubmitting || loading}
                    />
                  )}
                />
              </Box>
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={handleClose} 
            disabled={isSubmitting || loading}
            color="inherit"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting || loading}
          >
            {isSubmitting || loading ? "Salvando..." : "Salvar Alterações"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditUserModal;
