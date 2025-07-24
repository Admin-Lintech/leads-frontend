import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  Stack,
  IconButton,
  Divider,
  InputAdornment,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Edit, Phone } from "@mui/icons-material";
import { IMaskInput } from "react-imask";

// Tipagem do formulário
interface FormData {
  cnpj: string;
  companyName: string;
  email: string;
  contact: string;
  zipCode: string;
  address: string;
  number: string;
  complement: string;
  city: string;
  state: string;
}

// Componente de input com máscara
interface MaskedInputProps {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
  mask: string;
  value: string;
}

const MaskedInput = ({ onChange, name, mask, value, ...other }: MaskedInputProps) => {
  return (
    <IMaskInput
      {...other}
      mask={mask}
      value={value}
      onAccept={(value: string) => onChange({ target: { name, value } })}
    />
  );
};

// Props do componente principal
type PersonalDataProps = {
  user: any; // Substitua por uma interface exata se tiver
};

export default function PersonalData({ user }: PersonalDataProps) {
  const [formData, setFormData] = useState<FormData>({
    cnpj: "",
    companyName: "",
    email: "",
    contact: "",
    zipCode: "",
    address: "",
    number: "",
    complement: "",
    city: "",
    state: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        cnpj: user.document || "",
        companyName: user.name || "",
        email: user.email || "",
        contact: user.contact || "",
        zipCode: user.zipCode || "",
        address: user.address || "",
        number: user.number || "",
        complement: user.complement || "",
        city: user.city || "",
        state: user.state || "",
      });
    }
  }, [user]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMaskedChange = (event: { target: { name: string; value: string } }) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form data:", formData);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 4,
        border: "1px solid transparent",
        borderColor: "transparent",
        borderRadius: 2,
      }}
    >
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography
          variant="h6"
          sx={{
            color: "var(--layout-base-color)",
            fontWeight: 600,
          }}
        >
          Dados pessoais
        </Typography>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Editar meus dados
          </Typography>
          <IconButton size="small" sx={{ color: "var(--layout-base-color)" }}>
            <Edit fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      {/* Form */}
      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* CNPJ */}
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="CNPJ"
              name="cnpj"
              value={formData.cnpj}
              onChange={handleChange}
              InputProps={{
                inputComponent: MaskedInput as any,
                inputProps: { mask: "00.000.000/0000-00" },
              }}
              helperText="Apenas números"
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />

          </Grid>

          {/* Company Name */}
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Company Name"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* Email */}
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Contact"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Phone fontSize="small" />
                      <Typography variant="body2">+55</Typography>
                    </Stack>
                  </InputAdornment>
                ),
                inputComponent: MaskedInput as any,
                inputProps: {
                  mask: "(00) 0 0000-0000",
                },
              }}
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* ZIP Code */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="ZIP Code"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              InputProps={{
                inputComponent: MaskedInput as any,
                inputProps: {
                  mask: "00000-000",
                },
              }}
              placeholder="Ex. 12345-000"
              helperText="Numbers only"
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* Address */}
          <Grid size={{ xs: 12, md: 5 }}>
            <TextField
              fullWidth
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Ex. Avenida Leads Negocios"
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* Number */}
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              label="Number"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="Number"
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* Complement */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Complement"
              name="complement"
              value={formData.complement}
              onChange={handleChange}
              placeholder="Apartment, room, suite, etc"
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* City */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              required
              sx={{
                '& .MuiOutlinedInput-root fieldset': { borderColor: 'var(--layout-base-color)' },
                '& .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset, \
                & .MuiOutlinedInput-root.Mui-error fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiFormHelperText-root': {
                  color: 'var(--layout-base-color)',
                },
              }}
            />
          </Grid>

          {/* State */}
          <Grid size={{ xs: 12, md: 4 }}>
            <FormControl fullWidth required
            sx={{
  '& .MuiOutlinedInput-root fieldset, \
   & .MuiOutlinedInput-root:hover fieldset, \
   & .MuiOutlinedInput-root.Mui-focused fieldset': {
    borderColor: 'var(--layout-base-color)',
  },
  '& .MuiOutlinedInput-input, \
   & .MuiInputLabel-root, \
   & .MuiInputLabel-root.Mui-focused, \
   & .MuiSelect-icon': {
    color: 'var(--layout-base-color)',
  },
}}>
              <InputLabel>State</InputLabel>
              <Select
                name="state"
                value={formData.state}
                onChange={(e) => handleChange(e as ChangeEvent<HTMLInputElement>)}
                label="State"
                
              >
                <MenuItem value="AC">Acre</MenuItem>
                <MenuItem value="AL">Alagoas</MenuItem>
                <MenuItem value="AP">Amapá</MenuItem>
                <MenuItem value="AM">Amazonas</MenuItem>
                <MenuItem value="BA">Bahia</MenuItem>
                <MenuItem value="CE">Ceará</MenuItem>
                <MenuItem value="DF">Distrito Federal</MenuItem>
                <MenuItem value="ES">Espírito Santo</MenuItem>
                <MenuItem value="GO">Goiás</MenuItem>
                <MenuItem value="MA">Maranhão</MenuItem>
                <MenuItem value="MT">Mato Grosso</MenuItem>
                <MenuItem value="MS">Mato Grosso do Sul</MenuItem>
                <MenuItem value="MG">Minas Gerais</MenuItem>
                <MenuItem value="PA">Pará</MenuItem>
                <MenuItem value="PB">Paraíba</MenuItem>
                <MenuItem value="PR">Paraná</MenuItem>
                <MenuItem value="PE">Pernambuco</MenuItem>
                <MenuItem value="PI">Piauí</MenuItem>
                <MenuItem value="RJ">Rio de Janeiro</MenuItem>
                <MenuItem value="RN">Rio Grande do Norte</MenuItem>
                <MenuItem value="RS">Rio Grande do Sul</MenuItem>
                <MenuItem value="RO">Rondônia</MenuItem>
                <MenuItem value="RR">Roraima</MenuItem>
                <MenuItem value="SC">Santa Catarina</MenuItem>
                <MenuItem value="SP">São Paulo</MenuItem>
                <MenuItem value="SE">Sergipe</MenuItem>
                <MenuItem value="TO">Tocantins</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
