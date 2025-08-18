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
  Chip,
  Button,
} from "@mui/material";
import { Edit, Phone, Close, Add } from "@mui/icons-material";
import { IMaskInput } from "react-imask";
import { useAppDispatch, useAppSelector } from "@/stores";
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
  services: string[];
  interests: string[];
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
  const user = useAppSelector((state) => state.auth!.user);
  const freelancerTypes = useAppSelector((state) => state.project.freelancerTypes);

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
    services: [],
    interests: [],
  });

  const dispatch = useAppDispatch();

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
        services: ["UI/UX Design, remoto"],
        interests: ["Design", "Informática"],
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

  const handleAddService = (service: string) => {
    if (!formData.services.includes(service)) {
      setFormData((prev) => ({
        ...prev,
        services: [...prev.services, service],
      }));
    }
  };

  const handleRemoveService = (serviceToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.filter((service) => service !== serviceToRemove),
    }));
  };

  const handleAddInterest = (interest: string) => {
    if (!formData.interests.includes(interest)) {
      setFormData((prev) => ({
        ...prev,
        interests: [...prev.interests, interest],
      }));
    }
  };

  const handleRemoveInterest = (interestToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.filter((interest) => interest !== interestToRemove),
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

          {/* Services Section */}
          <Grid size={{ xs: 12 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2, mt: 2 }}>
              <Typography
                variant="h6"
                sx={{
                  color: "primary.main",
                  fontWeight: 600,
                }}
              >
                Serviços
              </Typography>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Editar serviços
                </Typography>
                <IconButton size="small" sx={{ color: "primary.main" }}>
                  <Edit fontSize="small" />
                </IconButton>
              </Stack>
            </Stack>
            <Divider sx={{ mb: 3 }} />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" sx={{ mb: 2, color: "text.primary" }}>
              Tipo de serviço que você oferece:
            </Typography>
            
            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 2 }}>
              {formData.services.map((service, index) => (
                <Chip
                  key={index}
                  label={service}
                  onDelete={() => handleRemoveService(service)}
                  deleteIcon={<Close sx={{ fontSize: 16 }} />}
                  sx={{
                    backgroundColor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    "& .MuiChip-label": {
                      color: "text.primary",
                    },
                    "& .MuiChip-deleteIcon": {
                      color: "error.main",
                    },
                  }}
                />
              ))}
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1.5,
                flexWrap: "wrap",
              }}
            >
              <ProfileInput
                placeholder="Adicionar serviço"
                variant="outlined"
                sx={{
                  flexGrow: 1,
                  minWidth: "300px",
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          backgroundColor: "primary.main",
                          color: "white",
                          px: 2,
                          py: 1,
                          borderRadius: "50px",
                          fontSize: "0.875rem",
                          cursor: "pointer",
                        }}
                      >
                        <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                          Remoto
                        </Typography>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          ▲
                        </Box>
                      </Box>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </Grid>

          {/* Interests Section */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" sx={{ mb: 2, color: "text.primary", mt: 4 }}>
              Selecione as suas Habilidades
            </Typography>
            
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                alignItems: "center",
                p: 2,
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1.5,
              }}
            >
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {formData.interests.map((interest, index) => (
                  <Chip
                    key={index}
                    label={interest}
                    onDelete={() => handleRemoveInterest(interest)}
                    deleteIcon={<Close sx={{ fontSize: 16 }} />}
                    sx={{
                      backgroundColor: "#D9E4F3",
                      border: "1px solid",
                      borderColor: "divider",
                      "& .MuiChip-label": {
                        color: "primary.main",
                      },
                      "& .MuiChip-deleteIcon": {
                        color: "error.main",
                      },
                    }}
                  />
                ))}
              </Box>
              
              <Button
                startIcon={<Add />}
                variant="outlined"
                size="small"
                onClick={() => handleAddInterest("Nova habilidade")}
                sx={{
                  borderRadius: 1.5,
                  borderColor: "primary.main",
                  color: "primary.main",
                  "&:hover": {
                    backgroundColor: "primary.light",
                    borderColor: "primary.main",
                  },
                }}
              >
                Adicionar
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
