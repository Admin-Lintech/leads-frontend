import React, { useEffect, useState, useMemo, useCallback, useRef } from "react";
import type { FormEvent } from "react";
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
  CircularProgress,
} from "@mui/material";
import { Edit, Phone, Close } from "@mui/icons-material";
import { IMaskInput } from "react-imask";
import { useAppSelector, useAppDispatch } from "@/stores";
import { updateProfile } from "@/stores/auth/authActions";
import { ProfileInput } from "./styles";
import { StyledAutocomplete } from "@/components/projects/styles";
import { fetchAddressByCep } from "@/services/viaCepService";
import type { Skill } from "@/models/skill";
import type { FreelancerType } from "@/models/freelancerType";
import { BRAZILIAN_STATES } from "@/data/brazilianStates";
import { showToast, ToastSeverity } from "@/stores/toast";

interface PersonalDataProps {
  onFormStateChange?: (
    isFormDirty: boolean,
    isSaving: boolean,
    handleSave: () => void,
    handleDiscard: () => void
  ) => void;
}

// Componente de input com máscara - otimizado
interface MaskedInputProps {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
  mask: string;
  value: string;
}

const MaskedInput = React.memo(({ onChange, name, mask, value, ...other }: MaskedInputProps) => {
  const memoizedOnAccept = useCallback(
    (value: string) => {
      onChange({ target: { name, value } });
    },
    [onChange, name]
  );

  return <IMaskInput {...other} mask={mask} value={value} onAccept={memoizedOnAccept} />;
});

export default React.memo(function PersonalData({ onFormStateChange }: PersonalDataProps = {}) {
  const user = useAppSelector((state) => state.auth!.user);
  const freelancerTypes = useAppSelector((state) => state.project.freelancerTypes);
  const dispatch = useAppDispatch();

  // Estados individuais para melhor performance
  const [document, setDocument] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState("");
  const [complement, setComplement] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [freelancerTypeIds, setFreelancerTypeIds] = useState<number[]>([]);
  const [skillIds, setSkillIds] = useState<number[]>([]);

  // Dados originais para comparação
  const [originalDocument, setOriginalDocument] = useState("");
  const [originalName, setOriginalName] = useState("");
  const [originalEmail, setOriginalEmail] = useState("");
  const [originalPhone, setOriginalPhone] = useState("");
  const [originalPostalCode, setOriginalPostalCode] = useState("");
  const [originalAddress, setOriginalAddress] = useState("");
  const [originalNumber, setOriginalNumber] = useState("");
  const [originalComplement, setOriginalComplement] = useState("");
  const [originalCity, setOriginalCity] = useState("");
  const [originalState, setOriginalState] = useState("");
  const [originalFreelancerTypeIds, setOriginalFreelancerTypeIds] = useState<number[]>([]);
  const [originalSkillIds, setOriginalSkillIds] = useState<number[]>([]);
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [loadingCep, setLoadingCep] = useState(false);

  const [freelancerTypeInputValue, setFreelancerTypeInputValue] = useState("");
  const [skillInputValue, setSkillInputValue] = useState("");

  const isUpdatingRef = useRef(false);

  // Ref para armazenar o valor atual dos dados do formulário
  const formDataRef = useRef({
    document,
    name,
    email,
    phone,
    postalCode,
    address,
    number,
    complement,
    city,
    state,
    freelancerTypeIds,
    skillIds,
  });

  // Atualizar o ref sempre que qualquer campo mudar
  useEffect(() => {
    formDataRef.current = {
      document,
      name,
      email,
      phone,
      postalCode,
      address,
      number,
      complement,
      city,
      state,
      freelancerTypeIds,
      skillIds,
    };
  }, [document, name, email, phone, postalCode, address, number, complement, city, state, freelancerTypeIds, skillIds]);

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

      // Atualizar estados individuais
      setDocument(initialData.document);
      setName(initialData.name);
      setEmail(initialData.email);
      setPhone(initialData.phone);
      setPostalCode(initialData.postalCode);
      setAddress(initialData.address);
      setNumber(initialData.number);
      setComplement(initialData.complement);
      setCity(initialData.city);
      setState(initialData.state);
      setFreelancerTypeIds(initialData.freelancerTypeIds);
      setSkillIds(initialData.skillIds);

      // Atualizar dados originais
      setOriginalDocument(initialData.document);
      setOriginalName(initialData.name);
      setOriginalEmail(initialData.email);
      setOriginalPhone(initialData.phone);
      setOriginalPostalCode(initialData.postalCode);
      setOriginalAddress(initialData.address);
      setOriginalNumber(initialData.number);
      setOriginalComplement(initialData.complement);
      setOriginalCity(initialData.city);
      setOriginalState(initialData.state);
      setOriginalFreelancerTypeIds(initialData.freelancerTypeIds);
      setOriginalSkillIds(initialData.skillIds);

      setIsFormDirty(false);
    }
  }, [user]);

  // Detectar mudanças no formulário - otimizado com estados individuais
  useEffect(() => {
    if (!isUpdatingRef.current) {
      const hasChanges =
        document !== originalDocument ||
        name !== originalName ||
        email !== originalEmail ||
        phone !== originalPhone ||
        postalCode !== originalPostalCode ||
        address !== originalAddress ||
        number !== originalNumber ||
        complement !== originalComplement ||
        city !== originalCity ||
        state !== originalState ||
        JSON.stringify(freelancerTypeIds) !== JSON.stringify(originalFreelancerTypeIds) ||
        JSON.stringify(skillIds) !== JSON.stringify(originalSkillIds);

      if (hasChanges !== isFormDirty) {
        setIsFormDirty(hasChanges);
      }
    }
  }, [document, name, email, phone, postalCode, address, number, complement, city, state, freelancerTypeIds, skillIds, originalDocument, originalName, originalEmail, originalPhone, originalPostalCode, originalAddress, originalNumber, originalComplement, originalCity, originalState, originalFreelancerTypeIds, originalSkillIds, isFormDirty]);

  const handleDiscard = useCallback(() => {
    isUpdatingRef.current = true;

    // Restaurar valores originais
    setDocument(originalDocument);
    setName(originalName);
    setEmail(originalEmail);
    setPhone(originalPhone);
    setPostalCode(originalPostalCode);
    setAddress(originalAddress);
    setNumber(originalNumber);
    setComplement(originalComplement);
    setCity(originalCity);
    setState(originalState);
    setFreelancerTypeIds(originalFreelancerTypeIds);
    setSkillIds(originalSkillIds);

    setIsFormDirty(false);

    // Reset do ref após um pequeno delay
    setTimeout(() => {
      isUpdatingRef.current = false;
    }, 0);
  }, [
    originalDocument,
    originalName,
    originalEmail,
    originalPhone,
    originalPostalCode,
    originalAddress,
    originalNumber,
    originalComplement,
    originalCity,
    originalState,
    originalFreelancerTypeIds,
    originalSkillIds,
  ]);

  // Auto-preencher endereço via ViaCEP
  useEffect(() => {
    const fetchAddress = async () => {
      if (postalCode.length === 9 && postalCode !== originalPostalCode) {
        setLoadingCep(true);
        try {
          const data = await fetchAddressByCep(postalCode);
          if (data.logradouro && data.logradouro.trim() !== "") {
            setAddress(data.logradouro);
          }
          if (data.localidade && data.localidade.trim() !== "") {
            setCity(data.localidade);
          }
          if (data.uf && data.uf.trim() !== "") {
            setState(data.uf);
          }
        } catch (error) {
          console.error("Erro ao buscar endereço:", error);
        } finally {
          setLoadingCep(false);
        }
      }
    };

    fetchAddress();
  }, [postalCode, originalPostalCode]);

  const availableSkills = useMemo(() => {
    if (freelancerTypeIds.length === 0) return [];

    const skillMap = new Map<number, Skill>();
    freelancerTypeIds.forEach((typeId: number) => {
      const selectedType = freelancerTypes.find((type) => type.id === typeId);
      if (selectedType) {
        selectedType.skills.forEach((skill) => {
          skillMap.set(skill.id, skill);
        });
      }
    });

    return Array.from(skillMap.values());
  }, [freelancerTypes, freelancerTypeIds]);

  const handleAddFreelancerType = useCallback((freelancerType: FreelancerType) => {
    setFreelancerTypeIds((prev) => {
      if (!prev.includes(freelancerType.id)) {
        return [...prev, freelancerType.id];
      }
      return prev;
    });
    setFreelancerTypeInputValue("");
  }, []);

  const handleRemoveFreelancerType = useCallback(
    (freelancerTypeId: number) => {
      setFreelancerTypeIds((prev) => prev.filter((id) => id !== freelancerTypeId));

      // Remover skills que não são mais válidas
      setSkillIds((prev) => {
        const remainingTypeIds = freelancerTypeIds.filter((id) => id !== freelancerTypeId);
        return prev.filter((skillId) => {
          return remainingTypeIds.some((typeId) => {
            const type = freelancerTypes.find((t) => t.id === typeId);
            return type?.skills.some((skill) => skill.id === skillId);
          });
        });
      });
    },
    [freelancerTypeIds, freelancerTypes]
  );

  const handleAddSkill = useCallback((skill: Skill) => {
    setSkillIds((prev) => {
      if (!prev.includes(skill.id)) {
        return [...prev, skill.id];
      }
      return prev;
    });
    setSkillInputValue("");
  }, []);

  const handleRemoveSkill = useCallback((skillId: number) => {
    setSkillIds((prev) => prev.filter((id) => id !== skillId));
  }, []);

  const handleAddAllSkills = useCallback(() => {
    const allSkillIds = availableSkills.map((skill) => skill.id);
    setSkillIds(allSkillIds);
  }, [availableSkills]);

  const handleRemoveAllSkills = useCallback(() => {
    setSkillIds([]);
  }, []);

  // Componente memoizado para chips de freelancer types
  const FreelancerTypeChips = React.memo(() => (
    <Box
      sx={{
        display: "flex",
        gap: { xs: 1, md: 1.5 },
        flexWrap: "wrap",
        mb: 2,
        width: "100%",
      }}
    >
      {freelancerTypeIds.map((typeId: number) => {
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
              fontSize: { xs: "0.75rem", md: "0.875rem" },
              height: { xs: "28px", md: "32px" },
              "& .MuiChip-label": {
                color: "text.primary",
                padding: { xs: "0 8px", md: "0 12px" },
              },
              "& .MuiChip-deleteIcon": {
                color: "error.main",
                fontSize: { xs: "16px", md: "18px" },
              },
            }}
          />
        ) : null;
      })}
    </Box>
  ));

  // Componente memoizado para chips de skills
  const SkillChips = React.memo(() => (
    <Box
      sx={{
        display: "flex",
        gap: { xs: 0.5, md: 1 },
        flexWrap: "wrap",
        width: { xs: "100%", md: "auto" },
        minWidth: 0,
      }}
    >
      {skillIds.map((skillId: number) => {
        const skill = availableSkills.find((s) => s.id === skillId);
        return skill ? (
          <Chip
            key={skillId}
            label={skill.name}
            onDelete={() => handleRemoveSkill(skillId)}
            deleteIcon={<Close sx={{ fontSize: { xs: 14, md: 16 } }} />}
            sx={{
              backgroundColor: "#D9E4F3",
              border: "1px solid",
              borderColor: "divider",
              fontSize: { xs: "0.7rem", md: "0.875rem" },
              height: { xs: "26px", md: "32px" },
              "& .MuiChip-label": {
                color: "primary.main",
                padding: { xs: "0 6px", md: "0 12px" },
              },
              "& .MuiChip-deleteIcon": {
                color: "error.main",
                fontSize: { xs: "14px", md: "16px" },
              },
            }}
          />
        ) : null;
      })}
    </Box>
  ));

  const handleSubmit = useCallback(
    async (e?: FormEvent) => {
      if (e) e.preventDefault();

      setIsSaving(true);

      try {
        const updateData = {
          name,
          phone: phone.replaceAll(/\D/g, ""),
          postal_code: postalCode.replaceAll(/\D/g, ""),
          address,
          number: number ? number : undefined,
          complement,
          city,
          state,
          skill_ids: skillIds,
          freelancer_type_ids: freelancerTypeIds,
        };

        await dispatch(updateProfile(updateData)).unwrap();

        // Atualizar dados originais após salvar com sucesso
        setOriginalDocument(document);
        setOriginalName(name);
        setOriginalEmail(email);
        setOriginalPhone(phone);
        setOriginalPostalCode(postalCode);
        setOriginalAddress(address);
        setOriginalNumber(number);
        setOriginalComplement(complement);
        setOriginalCity(city);
        setOriginalState(state);
        setOriginalFreelancerTypeIds([...freelancerTypeIds]);
        setOriginalSkillIds([...skillIds]);

        setIsFormDirty(false);

        console.log("Perfil atualizado com sucesso!");

        dispatch(
          showToast({ message: "Perfil atualizado com sucesso!", severity: ToastSeverity.Success })
        );
      } catch (error) {
        console.error("Erro ao atualizar perfil:", error);
      } finally {
        setIsSaving(false);
      }
    },
    [
      dispatch,
      name,
      phone,
      postalCode,
      address,
      number,
      complement,
      city,
      state,
      skillIds,
      freelancerTypeIds,
      document,
    ]
  );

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
        py: { xs: 2, md: 3 },
        px: { xs: 1, sm: 2, md: 3 },
        mb: 2,
        border: "1px solid transparent",
        borderColor: "transparent",
        borderRadius: 2,
        maxWidth: "100%",
        width: "100%",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          mb: { xs: 1.5, md: 2 },
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: "primary.main",
            fontWeight: 600,
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Dados pessoais
        </Typography>
      </Stack>

      <Divider sx={{ mb: { xs: 2, md: 3 } }} />

      {/* Form */}
      <Box
        component="form"
        onSubmit={() => handleSubmit()}
        sx={{
          width: "100%",
          maxWidth: "100%",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          sx={{
            width: "100%",
            maxWidth: "100%",
            margin: 0,
            boxSizing: "border-box",
            "& .MuiGrid-item": {
              paddingLeft: { xs: "16px", md: "24px" },
              paddingTop: { xs: "16px", md: "24px" },
              maxWidth: "100%",
              boxSizing: "border-box",
            },
          }}
        >
          {/* CNPJ */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              {user?.document.length === 11 ? "CPF *" : "CNPJ *"}
            </Typography>
            <ProfileInput
              name="document"
              value={document}
              variant="outlined"
              disabled
              fullWidth
              size="small"
              InputProps={{
                inputComponent: MaskedInput as any,
                inputProps: {
                  mask: user?.document.length === 11 ? "000.000.000-00" : "00.000.000/0000-00",
                },
              }}
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* Company Name */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              {user?.document.length === 11 ? "Nome" : "Razão Social"}
            </Typography>
            <ProfileInput
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              variant="outlined"
              fullWidth
              size="small"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* Email */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              Email *
            </Typography>
            <ProfileInput
              name="email"
              type="email"
              value={email}
              variant="outlined"
              disabled
              fullWidth
              size="small"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              Contato *
            </Typography>
            <ProfileInput
              name="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              variant="outlined"
              fullWidth
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Phone fontSize="small" style={{ color: theme.palette.primary.main }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: "primary.main",
                          fontSize: { xs: "0.75rem", md: "0.8rem" },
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
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* Address Section */}
          <Grid size={{ xs: 12 }}>
            <Typography
              variant="h6"
              sx={{
                color: "primary.main",
                fontWeight: 600,
                mb: { xs: 1.5, md: 2 },
                mt: { xs: 2, md: 2 },
                fontSize: { xs: "1.1rem", md: "1.25rem" },
              }}
            >
              Endereço
            </Typography>
            <Divider sx={{ mb: { xs: 2, md: 3 } }} />
          </Grid>

          {/* ZIP Code - alone on its own line */}
          <Grid size={{ xs: 12 }}>
            <Grid container spacing={{ xs: 2, md: 3 }}>
              <Grid size={{ xs: 12, sm: 8, md: 6 }}>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 1,
                    color: "primary.main",
                    fontWeight: 500,
                    fontSize: { xs: "0.875rem", md: "0.875rem" },
                  }}
                >
                  CEP *
                </Typography>
                <ProfileInput
                  fullWidth
                  name="postalCode"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  variant="outlined"
                  size="small"
                  disabled={loadingCep}
                  InputProps={{
                    inputComponent: MaskedInput as any,
                    inputProps: {
                      mask: "00000-000",
                    },
                    endAdornment: loadingCep ? (
                      <InputAdornment position="end">
                        <CircularProgress size={16} />
                      </InputAdornment>
                    ) : null,
                  }}
                  placeholder="Ex. 12345-000"
                  required
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontSize: { xs: "0.875rem", md: "0.9rem" },
                      height: { xs: "36px", md: "38px" },
                      minHeight: { xs: "36px", md: "38px" },
                    },
                  }}
                />
              </Grid>
            </Grid>
          </Grid>

          {/* Address fields in the line below */}
          {/* Address */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              Endereço *
            </Typography>
            <ProfileInput
              name="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              variant="outlined"
              fullWidth
              size="small"
              placeholder="Ex. Avenida Leads Negocios"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* Number */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              Número *
            </Typography>
            <ProfileInput
              name="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              variant="outlined"
              fullWidth
              size="small"
              placeholder="Número"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* Complement */}
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              Complemento
            </Typography>
            <ProfileInput
              name="complement"
              value={complement}
              onChange={(e) => setComplement(e.target.value)}
              variant="outlined"
              fullWidth
              size="small"
              placeholder="Apartamento, sala, conjunto, etc"
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* City */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              Cidade *
            </Typography>
            <ProfileInput
              name="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              variant="outlined"
              fullWidth
              size="small"
              placeholder="Cidade"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                },
              }}
            />
          </Grid>

          {/* State */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="body2"
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 500,
                fontSize: { xs: "0.875rem", md: "0.875rem" },
              }}
            >
              Estado *
            </Typography>
            <FormControl
              fullWidth
              required
              variant="outlined"
              size="small"
              sx={{
                width: "100%",
                maxWidth: "100%",
                minWidth: 0,
                boxSizing: "border-box",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  fontSize: { xs: "0.875rem", md: "0.9rem" },
                  height: { xs: "36px", md: "38px" },
                  minHeight: { xs: "36px", md: "38px" },
                  boxSizing: "border-box",
                  overflow: "hidden",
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
                value={state}
                onChange={(e) => setState(e.target.value)}
                displayEmpty
              >
                {BRAZILIAN_STATES.map((stateOption) => (
                  <MenuItem key={stateOption.value} value={stateOption.value}>
                    {stateOption.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Services Section */}
          <Grid size={{ xs: 12 }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              sx={{
                mb: { xs: 1.5, md: 2 },
                mt: { xs: 2, md: 2 },
                gap: { xs: 1, sm: 2 },
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  color: "primary.main",
                  fontWeight: 600,
                  fontSize: { xs: "1.1rem", md: "1.25rem" },
                }}
              >
                Serviços
              </Typography>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.75rem", md: "0.875rem" },
                  }}
                >
                  Editar serviços
                </Typography>
                <IconButton size="small" sx={{ color: "primary.main" }}>
                  <Edit fontSize="small" />
                </IconButton>
              </Stack>
            </Stack>
            <Divider sx={{ mb: { xs: 2, md: 3 } }} />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Typography
              variant="body1"
              sx={{
                mb: 2,
                color: "text.primary",
                fontSize: { xs: "0.875rem", md: "1rem" },
              }}
            >
              Tipo de serviço que você oferece:
            </Typography>

            <FreelancerTypeChips />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1.5,
                flexWrap: "wrap",
                flexDirection: { xs: "column", sm: "row" },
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
                options={freelancerTypes.filter((type) => !freelancerTypeIds.includes(type.id))}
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
                    size="small"
                    sx={{
                      backgroundColor: "#FCFDFF",
                      borderRadius: "12px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "#FCFDFF",
                        borderColor: "#B0C7E6",
                        fontSize: { xs: "0.875rem", md: "0.9rem" },
                        height: { xs: "36px", md: "38px" },
                        minHeight: { xs: "36px", md: "38px" },
                      },
                    }}
                  />
                )}
                sx={{
                  flexGrow: 1,
                  minWidth: { xs: "100%", sm: "300px" },
                  width: { xs: "100%", sm: "auto" },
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
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              sx={{
                mb: 2,
                mt: { xs: 3, md: 4 },
                gap: { xs: 2, sm: 1 },
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  color: "text.primary",
                  fontSize: { xs: "0.875rem", md: "1rem" },
                }}
              >
                Selecione as suas Habilidades
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleAddAllSkills}
                  disabled={
                    availableSkills.length === 0 || skillIds.length === availableSkills.length
                  }
                  sx={{
                    borderColor: "primary.main",
                    color: "primary.main",
                    textTransform: "none",
                    fontSize: { xs: "0.7rem", md: "0.75rem" },
                    padding: { xs: "6px 12px", md: "4px 12px" },
                    width: { xs: "100%", sm: "auto" },
                    whiteSpace: { xs: "nowrap", sm: "normal" },
                    "&:hover": {
                      backgroundColor: "secondary.light",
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
                  disabled={skillIds.length === 0}
                  sx={{
                    borderColor: "error.main",
                    color: "error.main",
                    textTransform: "none",
                    fontSize: { xs: "0.7rem", md: "0.75rem" },
                    padding: { xs: "6px 12px", md: "4px 12px" },
                    width: { xs: "100%", sm: "auto" },
                    whiteSpace: { xs: "nowrap", sm: "normal" },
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
                p: { xs: 1.5, md: 2 },
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1.5,
                flexDirection: { xs: "column", md: "row" },
              }}
            >
              <SkillChips />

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
                options={availableSkills.filter((skill) => !skillIds.includes(skill.id))}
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
                      freelancerTypeIds.length > 0
                        ? "Buscar habilidade..."
                        : "Selecione uma categoria primeiro"
                    }
                    disabled={freelancerTypeIds.length === 0}
                    size="small"
                    sx={{
                      backgroundColor: "#FCFDFF",
                      borderRadius: "12px",
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "#FCFDFF",
                        borderColor: "#B0C7E6",
                        fontSize: { xs: "0.875rem", md: "0.9rem" },
                        height: { xs: "36px", md: "38px" },
                        minHeight: { xs: "36px", md: "38px" },
                      },
                    }}
                  />
                )}
                sx={{
                  width: { xs: "100%", md: "300px" },
                  minWidth: { xs: "100%", md: "300px" },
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
});
