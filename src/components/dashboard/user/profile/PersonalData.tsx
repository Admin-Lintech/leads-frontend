import React, { useEffect, useState, useMemo, useCallback, useRef } from "react";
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

const MaskedInput = React.memo(({ onChange, name, mask, value, ...other }: MaskedInputProps) => {
  return (
    <IMaskInput
      {...other}
      mask={mask}
      value={value}
      onAccept={(value: string) => onChange({ target: { name, value } })}
    />
  );
});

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

  const isUpdatingRef = useRef(false);

  const formDataRef = useRef<FormData>(formData);

  useEffect(() => {
    formDataRef.current = formData;
  }, [formData]);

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
  }, [user]);

  useEffect(() => {
    if (originalData && !isUpdatingRef.current) {
      // Comparar formData com originalData para detectar mudanças
      // comparação deep antes de atualizar o objeto por inteiro
      const hasChanges = Object.keys(formData).some(key => {
        const currentValue = formData[key as keyof FormData];
        const originalValue = originalData[key as keyof FormData];
        return JSON.stringify(currentValue) !== JSON.stringify(originalValue);
      });

      if (hasChanges !== isFormDirty) {
        setIsFormDirty(hasChanges);
      }
    }
  }, [formData, originalData, isFormDirty]);

  const handleDiscard = useCallback(() => {
    if (originalData) {
      isUpdatingRef.current = true;
      
      setFormData(originalData);
      
      setIsFormDirty(false);
      
      setTimeout(() => {
        isUpdatingRef.current = false;
      }, 0);
    }
  }, [originalData]);

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const availableSkills = useMemo(() => {
    if (formData.freelancerTypeIds.length === 0) return [];

    const skillMap = new Map<number, Skill>();
    formData.freelancerTypeIds.forEach((typeId) => {
      const selectedType = freelancerTypes.find((type) => type.id === typeId);
      if (selectedType) {
        selectedType.skills.forEach((skill) => {
          skillMap.set(skill.id, skill);
        });
      }
    });

    return Array.from(skillMap.values());
  }, [freelancerTypes, formData.freelancerTypeIds]);

  const handleAddFreelancerType = useCallback(
    (freelancerType: FreelancerType) => {
      setFormData((prev) => {
        if (!prev.freelancerTypeIds.includes(freelancerType.id)) {
          return {
            ...prev,
            freelancerTypeIds: [...prev.freelancerTypeIds, freelancerType.id],
          };
        }
        return prev;
      });
      setFreelancerTypeInputValue("");
    },
    []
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
      setFormData((prev) => {
        if (!prev.skillIds.includes(skill.id)) {
          return {
            ...prev,
            skillIds: [...prev.skillIds, skill.id],
          };
        }
        return prev;
      });
      setSkillInputValue("");
    },
    []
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

  const handleSubmit = useCallback(async (e?: FormEvent) => {
    if (e) e.preventDefault();

    setIsSaving(true);

    try {
      const currentFormData = formDataRef.current;
      const updateData = {
        name: currentFormData.name,
        phone: currentFormData.phone.replaceAll(/\D/g, ""),
        postal_code: currentFormData.postalCode.replaceAll(/\D/g, ""),
        address: currentFormData.address,
        number: currentFormData.number,
        complement: currentFormData.complement,
        city: currentFormData.city,
        state: currentFormData.state,
        skill_ids: currentFormData.skillIds,
        freelancer_type_ids: currentFormData.freelancerTypeIds,
      };

      await dispatch(updateProfile(updateData)).unwrap();

      setOriginalData(currentFormData);
      setIsFormDirty(false);

      console.log("Perfil atualizado com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
    } finally {
      setIsSaving(false);
    }
  }, [dispatch]);

  useEffect(() => {
    if (onFormStateChange) {
      onFormStateChange(isFormDirty, isSaving, handleSubmit, handleDiscard);
    }
  }, [isFormDirty, isSaving, handleSubmit, handleDiscard, onFormStateChange]);

  const theme = useTheme();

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
