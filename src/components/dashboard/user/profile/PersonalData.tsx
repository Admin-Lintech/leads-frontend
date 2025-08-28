import { useEffect, useState, useMemo, useCallback } from "react";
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
  TextField,
  Button,
} from "@mui/material";
import { Edit, Phone, Close } from "@mui/icons-material";
import { IMaskInput } from "react-imask";
import { useAppSelector, useAppDispatch } from "@/stores";
import { updateProfile } from "@/stores/auth/authActions";
import { ProfileInput } from "./styles";
import { StyledAutocomplete } from "@/components/projects/styles";
import type { Skill } from "@/models/skill";
import type { FreelancerType } from "@/models/freelancerType";

interface PersonalDataProps {
  onFormStateChange?: (
    isFormDirty: boolean,
    isSaving: boolean,
    handleSave: () => void,
    handleDiscard: () => void
  ) => void;
}

interface FormData {
  document: string;
  name: string;
  email: string;
  phone: string;
  postalCode: string;
  address: string;
  number: string;
  complement: string;
  city: string;
  state: string;
  freelancerTypeIds: number[];
  skillIds: number[];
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

export default function PersonalData({ onFormStateChange }: PersonalDataProps = {}) {
  const user = useAppSelector((state) => state.auth!.user);
  const freelancerTypes = useAppSelector((state) => state.project.freelancerTypes);
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState<FormData>({
    document: "",
    name: "",
    email: "",
    phone: "",
    postalCode: "",
    address: "",
    number: "",
    complement: "",
    city: "",
    state: "",
    freelancerTypeIds: [],
    skillIds: [],
  });

  const [originalData, setOriginalData] = useState<FormData | null>(null);
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [freelancerTypeInputValue, setFreelancerTypeInputValue] = useState("");
  const [skillInputValue, setSkillInputValue] = useState("");

  useEffect(() => {
    if (user) {
      const initialData = {
        document: user.document || "",
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        postalCode: user.postal_code || "",
        address: user.address || "",
        number: user.number || "",
        complement: user.complement || "",
        city: user.city || "",
        state: user.state || "",
        freelancerTypeIds: user.freelancer_types?.map((ft) => ft.id) || [],
        skillIds: user.skills?.map((skill) => skill.id) || [],
      };

      setFormData(initialData);
      setOriginalData(initialData);
      setIsFormDirty(false);
    }

    console.log("Running user");
  }, [user]);

  // Detectar mudanças no formulário
  useEffect(() => {
    if (originalData) {
      const hasChanges = JSON.stringify(formData) !== JSON.stringify(originalData);
      setIsFormDirty(hasChanges);
    }

    console.log("Running formData and originalData");
  }, [formData, originalData]);

  const handleDiscard = useCallback(() => {
    if (originalData) {
      setFormData(originalData);
      setIsFormDirty(false);
    }
  }, [originalData]);

  // Notificar mudanças de estado para o componente pai
  useEffect(() => {
    if (onFormStateChange) {
      onFormStateChange(isFormDirty, isSaving, () => handleSubmit(), handleDiscard);
    }

    console.log("Running onFormStateChange");
  }, [isFormDirty, isSaving, handleDiscard, formData]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log(`Field changed: ${name}, New value: ${value}`);

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Memoização dos skills disponíveis baseado nas categorias selecionadas
  const availableSkills = useMemo(() => {
    if (formData.freelancerTypeIds.length > 0) {
      const allSkills: Skill[] = [];
      formData.freelancerTypeIds.forEach((typeId) => {
        const selectedType = freelancerTypes.find((type) => type.id === typeId);
        if (selectedType) {
          allSkills.push(...selectedType.skills);
        }
      });

      // Remover duplicatas por ID
      const uniqueSkills = allSkills.filter(
        (skill, index, self) => index === self.findIndex((s) => s.id === skill.id)
      );
      return uniqueSkills;
    }
    return [];
  }, [freelancerTypes, formData.freelancerTypeIds]);

  const handleAddFreelancerType = useCallback(
    (freelancerType: FreelancerType) => {
      if (!formData.freelancerTypeIds.includes(freelancerType.id)) {
        setFormData((prev) => ({
          ...prev,
          freelancerTypeIds: [...prev.freelancerTypeIds, freelancerType.id],
        }));

        setFreelancerTypeInputValue("");
      }
    },
    [formData.freelancerTypeIds]
  );

  const handleRemoveFreelancerType = useCallback(
    (freelancerTypeId: number) => {
      setFormData((prev) => ({
        ...prev,
        freelancerTypeIds: prev.freelancerTypeIds.filter((id) => id !== freelancerTypeId),

        // Remover skills que não são mais válidas
        skillIds: prev.skillIds.filter((skillId) => {
          const remainingTypeIds = prev.freelancerTypeIds.filter((id) => id !== freelancerTypeId);
          return remainingTypeIds.some((typeId) => {
            const type = freelancerTypes.find((t) => t.id === typeId);
            return type?.skills.some((skill) => skill.id === skillId);
          });
        }),
      }));
    },
    [formData.freelancerTypeIds, freelancerTypes]
  );

  const handleAddSkill = useCallback(
    (skill: Skill) => {
      if (!formData.skillIds.includes(skill.id)) {
        setFormData((prev) => ({
          ...prev,
          skillIds: [...prev.skillIds, skill.id],
        }));

        setSkillInputValue("");
      }
    },
    [formData.skillIds]
  );

  const handleRemoveSkill = useCallback((skillId: number) => {
    setFormData((prev) => ({
      ...prev,
      skillIds: prev.skillIds.filter((id) => id !== skillId),
    }));
  }, []);

  const handleAddAllSkills = useCallback(() => {
    const allSkillIds = availableSkills.map((skill) => skill.id);
    setFormData((prev) => ({
      ...prev,
      skillIds: allSkillIds,
    }));
  }, [availableSkills]);

  const handleRemoveAllSkills = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      skillIds: [],
    }));
  }, []);

  const handleSubmit = async (e?: FormEvent) => {
    if (e) e.preventDefault();

    setIsSaving(true);

    try {
      const updateData = {
        name: formData.name,
        phone: formData.phone.replaceAll(/\D/g, ""),
        postal_code: formData.postalCode.replaceAll(/\D/g, ""),
        address: formData.address,
        number: formData.number,
        complement: formData.complement,
        city: formData.city,
        state: formData.state,
        skill_ids: formData.skillIds,
        freelancer_type_ids: formData.freelancerTypeIds,
      };

      await dispatch(updateProfile(updateData)).unwrap();

      // Atualizar dados originais após salvar com sucesso
      setOriginalData(formData);
      setIsFormDirty(false);

      console.log("Perfil atualizado com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const theme = useTheme();

  useEffect(() => {
    console.log("Form changed:", formData);
  }, [formData]);

  return (
    <Paper
      elevation={0}
      sx={{
        py: 3,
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
      <Box component="form" onSubmit={() => handleSubmit()}>
        <Grid container spacing={3}>
          {/* CNPJ */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              {user?.document.length === 11 ? "CPF *" : "CNPJ *"}
            </Typography>
            <ProfileInput
              name="document"
              value={formData.document}
              variant="outlined"
              disabled
              InputProps={{
                inputComponent: MaskedInput as any,
                inputProps: {
                  mask: user?.document.length === 11 ? "000.000.000-00" : "00.000.000/0000-00",
                },
              }}
              required
            />
          </Grid>

          {/* Company Name */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="body2" sx={{ mb: 1, color: "primary.main", fontWeight: 500 }}>
              {user?.document.length === 11 ? "Nome" : "Razão Social"}
            </Typography>
            <ProfileInput
              name="name"
              value={formData.name}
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
              variant="outlined"
              disabled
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
                mt: 2,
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
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 2, mt: 2 }}
            >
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
              {formData.freelancerTypeIds.map((typeId) => {
                const freelancerType = freelancerTypes.find((type) => type.id === typeId);
                return freelancerType ? (
                  <Chip
                    key={typeId}
                    label={freelancerType.name}
                    onDelete={() => handleRemoveFreelancerType(typeId)}
                    deleteIcon={<Close sx={{ fontSize: "1.1rem !important" }} />}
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
                ) : null;
              })}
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
              <StyledAutocomplete
                value={null}
                inputValue={freelancerTypeInputValue}
                onInputChange={(_, newInputValue) => {
                  setFreelancerTypeInputValue(newInputValue);
                }}
                onChange={(_, newValue) => {
                  if (newValue) {
                    handleAddFreelancerType(newValue as FreelancerType);
                  }
                }}
                options={freelancerTypes.filter(
                  (type) => !formData.freelancerTypeIds.includes(type.id)
                )}
                getOptionLabel={(option) => (option as FreelancerType).name}
                filterOptions={(options, { inputValue }) =>
                  options.filter((option) =>
                    (option as FreelancerType).name.toLowerCase().includes(inputValue.toLowerCase())
                  )
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Buscar categoria de serviço..."
                    sx={{
                      backgroundColor: "#FCFDFF",
                      borderRadius: "12px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "#FCFDFF",
                        borderColor: "#B0C7E6",
                        fontSize: "16px",
                      },
                    }}
                  />
                )}
                sx={{
                  flexGrow: 1,
                  minWidth: "300px",
                  "& .MuiAutocomplete-inputRoot": {
                    padding: "4px 14px !important",
                  },
                }}
              />
            </Box>
          </Grid>

          {/* Interests Section */}
          <Grid size={{ xs: 12 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mb: 2, mt: 4 }}
            >
              <Typography variant="body1" sx={{ color: "text.primary" }}>
                Selecione as suas Habilidades
              </Typography>

              <Stack direction="row" spacing={1}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleAddAllSkills}
                  disabled={
                    availableSkills.length === 0 ||
                    formData.skillIds.length === availableSkills.length
                  }
                  sx={{
                    borderColor: "primary.main",
                    color: "primary.main",
                    textTransform: "none",
                    fontSize: "0.75rem",
                    padding: "4px 12px",
                    "&:hover": {
                      backgroundColor: "primary.light",
                      borderColor: "primary.main",
                    },
                    "&:disabled": {
                      borderColor: "grey.300",
                      color: "grey.400",
                    },
                  }}
                >
                  Adicionar todos as habilidades
                </Button>

                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleRemoveAllSkills}
                  disabled={formData.skillIds.length === 0}
                  sx={{
                    borderColor: "error.main",
                    color: "error.main",
                    textTransform: "none",
                    fontSize: "0.75rem",
                    padding: "4px 12px",
                    "&:hover": {
                      backgroundColor: "error.light",
                      borderColor: "error.main",
                    },
                    "&:disabled": {
                      borderColor: "grey.300",
                      color: "grey.400",
                    },
                  }}
                >
                  Remover todas as habilidades
                </Button>
              </Stack>
            </Stack>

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
                {formData.skillIds.map((skillId) => {
                  const skill = availableSkills.find((s) => s.id === skillId);
                  return skill ? (
                    <Chip
                      key={skillId}
                      label={skill.name}
                      onDelete={() => handleRemoveSkill(skillId)}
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
                  ) : null;
                })}
              </Box>

              <StyledAutocomplete
                value={null}
                inputValue={skillInputValue}
                onInputChange={(_, newInputValue) => {
                  setSkillInputValue(newInputValue);
                }}
                onChange={(_, newValue) => {
                  if (newValue) {
                    handleAddSkill(newValue as Skill);
                  }
                }}
                options={availableSkills.filter((skill) => !formData.skillIds.includes(skill.id))}
                getOptionLabel={(option) => (option as Skill).name}
                filterOptions={(options, { inputValue }) =>
                  options.filter((option) =>
                    (option as Skill).name.toLowerCase().includes(inputValue.toLowerCase())
                  )
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formData.freelancerTypeIds.length > 0
                        ? "Buscar habilidade..."
                        : "Selecione uma categoria primeiro"
                    }
                    disabled={formData.freelancerTypeIds.length === 0}
                    sx={{
                      backgroundColor: "#FCFDFF",
                      borderRadius: "12px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "#FCFDFF",
                        borderColor: "#B0C7E6",
                        fontSize: "16px",
                      },
                    }}
                  />
                )}
                sx={{
                  minWidth: "300px",
                  "& .MuiAutocomplete-inputRoot": {
                    padding: "4px 14px !important",
                  },
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
