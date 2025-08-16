import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Box,
  Typography,
  Grid,
  Stack,
  IconButton,
  Divider,
  InputAdornment,
  Paper,
  FormControl,
  Select,
  MenuItem,
  useTheme,
} from "@mui/material";
import { Edit, Phone } from "@mui/icons-material";
import { IMaskInput } from "react-imask";
import { useAppSelector } from "@/stores";
import { ProfileInput } from "./styles";

// Tipagem do formulário
interface FormData {
  cnpj: string;
  companyName: string;
  email: string;
  phone: string;
  postalCode: string;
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

export default function PersonalData() {
  const user = useAppSelector((state) => state.auth.user);

  const [formData, setFormData] = useState<FormData>({
    cnpj: "",
    companyName: "",
    email: "",
    phone: "",
    postalCode: "",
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
        phone: user.phone || "",
        postalCode: user.postal_code || "",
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form data:", formData);
  };

  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 2,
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
            color: "primary.main",
            fontWeight: 600,
          }}
        >
          Dados pessoais
        </Typography>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Editar meus dados
          </Typography>
          <IconButton size="small" sx={{ color: "primary.main" }}>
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
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              CNPJ *
            </Typography>
            <ProfileInput
              name="cnpj"
              value={formData.cnpj}
              onChange={handleChange}
              variant="outlined"
              InputProps={{
                inputComponent: MaskedInput as any,
                inputProps: { mask: "00.000.000/0000-00" },
              }}
              required
            />
          </Grid>

          {/* Company Name */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Razão social *
            </Typography>
            <ProfileInput
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              variant="outlined"
              required
            />
          </Grid>

          {/* Email */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Email *
            </Typography>
            <ProfileInput
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              variant="outlined"
              required
            />
          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Contato *
            </Typography>
            <ProfileInput
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Phone fontSize="small" style={{ color: theme.palette.primary.main }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: "primary.main",
                        }}
                      >
                        +55
                      </Typography>
                    </Stack>
                  </InputAdornment>
                ),
                inputComponent: MaskedInput as any,
                inputProps: {
                  mask: "(00) 0 0000-0000",
                },
              }}
              required
            />
          </Grid>

          {/* Address Section */}
          <Grid size={{ xs: 12 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: "primary.main", 
                fontWeight: 600, 
                mb: 2, 
                mt: 2 
              }}
            >
              Endereço
            </Typography>
            <Divider sx={{ mb: 3 }} />
          </Grid>

          {/* ZIP Code - alone on its own line */}
          <Grid size={{ xs: 12 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
                  CEP *
                </Typography>
                <ProfileInput
                  fullWidth
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  variant="outlined"
                  InputProps={{
                    inputComponent: MaskedInput as any,
                    inputProps: {
                      mask: "00000-000",
                    },
                  }}
                  placeholder="Ex. 12345-000"
                  required
                />
              </Grid>
            </Grid>
          </Grid>

          {/* Address fields in the line below */}
          {/* Address */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Endereço *
            </Typography>
            <ProfileInput
              name="address"
              value={formData.address}
              onChange={handleChange}
              variant="outlined"
              placeholder="Ex. Avenida Leads Negocios"
              required
            />
          </Grid>

          {/* Number */}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Número *
            </Typography>
            <ProfileInput
              name="number"
              value={formData.number}
              onChange={handleChange}
              variant="outlined"
              placeholder="Número"
              required
            />
          </Grid>

          {/* Complement */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Complemento
            </Typography>
            <ProfileInput
              name="complement"
              value={formData.complement}
              onChange={handleChange}
              variant="outlined"
              placeholder="Apartamento, sala, conjunto, etc"
            />
          </Grid>

          {/* City */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Cidade *
            </Typography>
            <ProfileInput
              name="city"
              value={formData.city}
              onChange={handleChange}
              variant="outlined"
              placeholder="Cidade"
              required
            />
          </Grid>

          {/* State */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              Estado *
            </Typography>
            <FormControl
              fullWidth
              required
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root ": {
                  borderRadius: "8px",
                },
                "& .MuiOutlinedInput-input, \
   & .MuiSelect-icon": {
                  color: "primary.main",
                },
                borderRadius: "8px",
              }}
            >
              <Select
                name="state"
                value={formData.state}
                onChange={(e) => handleChange(e as ChangeEvent<HTMLInputElement>)}
                displayEmpty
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
