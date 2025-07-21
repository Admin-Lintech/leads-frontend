import {
  Autocomplete,
  Box,
  Button,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  alpha,
  styled,
} from "@mui/material";
import {
  Add,
  ArrowDropDown,
  Close,
  LocationOn,
  DesktopWindows,
  ArrowBack,
  Send,
} from "@mui/icons-material";
import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { CustomPalette } from "../../../theme/palette";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { createProjectSchema } from "@/schemas/projects/project";
import { useAppDispatch, useAppSelector } from "@/stores";
import { 
  updateFormData, 
  setFormField, 
  addSkill, 
  removeSkill as removeSkillAction,
  addFile,
  removeFile as removeFileAction,
  setSubmitting 
} from "@/stores/project/projectSlice";

type CreateProjectFormData = z.infer<typeof createProjectSchema>;

// Styled Components
const StyledTextField = styled(TextField)(({ theme }) => ({
  backgroundColor: "#FCFDFF",
  borderRadius: "12px",
  
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "16px",
    padding: "4px 0",
  },
  "& .MuiOutlinedInput-input": {
    color: theme.palette.primary.main,
    padding: "16px 14px",
    "&::placeholder": {
      color: (theme.palette as CustomPalette).blue.placeholder,
      opacity: 1,
    },
  },
  "& .MuiInputBase-multiline": {
    padding: "16px 14px",
  },
}));

const StyledSelect = styled(TextField)(({ theme }) => ({
  backgroundColor: "#FCFDFF",
  borderRadius: "12px",
  
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "16px",
  },
  "& .MuiOutlinedInput-input": {
    padding: "16px 14px",
  },
  "& .MuiSelect-select": {
    color: theme.palette.primary.main,
    padding: "16px 14px",
  },
}));

const FieldLabel = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#002C68",
  marginBottom: "12px",
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "24px",
  color: theme.palette.primary.main,
  marginBottom: "24px",
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 900,
  fontSize: "42px",
  color: theme.palette.primary.main,
  textAlign: "left",
  marginBottom: "8px",
}));

const FileUploadBox = styled(Box)(({ theme }) => ({
  backgroundColor: "#E6EDF7",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  padding: "40px 24px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
  cursor: "pointer",
  transition: "all 0.3s ease",
  minHeight: "140px",
  "&:hover": {
    backgroundColor: alpha("#E6EDF7", 0.8),
  },
}));

const UploadButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #001E47 100%)`,
  color: "#FCFDFF",
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "16px",
  fontWeight: 400,
  padding: "24px",
  minWidth: "200px",
  border: "1px solid #E6EDF7",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, #001E47 100%)`,
  },
}));

const SkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: "#FCFDFF",
  borderRadius: "8px",
  "& .MuiChip-deleteIcon": {
    color: "#FCFDFF",
  },
}));

const StyledAutocomplete = styled(Autocomplete)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "16px",
    padding: "4px 14px",
    "& .MuiOutlinedInput-input": {
      color: theme.palette.primary.main,
      padding: "12px 0",
      "&::placeholder": {
        color: (theme.palette as CustomPalette).blue.placeholder,
        opacity: 1,
      },
    },
  },
  "& .MuiAutocomplete-endAdornment": {
    right: "14px",
  },
  "& .MuiAutocomplete-clearIndicator": {
    color: theme.palette.primary.main,
  },
  "& .MuiAutocomplete-popupIndicator": {
    color: theme.palette.primary.main,
  },
}));

const ServiceTypeButton = styled(Button)<{ selected?: boolean }>(({ theme, selected }) => ({
  padding: "16px 32px",
  borderRadius: "12px",
  textTransform: "none",
  fontWeight: 400,
  fontSize: "20px",
  border: selected ? `1px solid ${theme.palette.primary.main}` : "1px solid #B0C7E6",
  backgroundColor: selected ? "#FCFDFF" : "#E6EDF7",
  color: selected ? theme.palette.primary.main : "#567BAD",
  "&:hover": {
    backgroundColor: selected ? "#FCFDFF" : alpha("#E6EDF7", 0.8),
  },
}));

const categories = [
  "Eletricista",
  "Diarista",
  "Designer Gráfico",
  "Desenvolvedor",
  "Pintor",
  "Encanador",
  "Jardineiro",
  "Mecânico",
];

const skillsOptions = [
  "Tecnologia",
  "Sites",
  "Programação",
  "Design",
  "Marketing",
  "Vendas",
  "Consultoria",
  "Educação",
];

const countryOptions = [
  { code: "+55", country: "BR" },
  { code: "+1", country: "US" },
  { code: "+44", country: "UK" },
  { code: "+34", country: "ES" },
  { code: "+33", country: "FR" },
  { code: "+49", country: "DE" },
  { code: "+39", country: "IT" },
  { code: "+351", country: "PT" },
];

export default function CreateProject() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { formData, isSubmitting } = useAppSelector((state) => state.project);
  
  const [categoryFilter, setCategoryFilter] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [countryCode, setCountryCode] = useState("+55");

  // Função para aplicar máscara de telefone
  const formatPhoneNumber = (value: string) => {
    // Remove tudo que não é número
    const cleanValue = value.replace(/\D/g, '');
    
    // Aplica a máscara (99) 9 9999-9999
    if (cleanValue.length <= 2) {
      return cleanValue;
    } else if (cleanValue.length <= 3) {
      return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2)}`;
    } else if (cleanValue.length <= 7) {
      return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(3)}`;
    } else {
      return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(3, 7)}-${cleanValue.slice(7, 11)}`;
    }
  };

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, onChange: (value: string) => void) => {
    const { value } = event.target;
    const formattedValue = formatPhoneNumber(value);
    onChange(formattedValue);
    dispatch(setFormField({ field: 'phone', value: formattedValue }));
  };

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateProjectFormData>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      title: formData.title || "",
      category: formData.category || "",
      description: formData.description || "",
      skills: formData.skills || [],
      deadline: formData.deadline || undefined,
      fullName: formData.fullName || "Fernanda Monteiro", // Pré-preenchido como no design
      email: formData.email || "fernandamonteiro@email.com.br", // Pré-preenchido como no design
      phone: formData.phone || "(91) 9 1234-5678", // Pré-preenchido como no design
      serviceType: formData.serviceType || undefined,
      files: formData.files || [],
    },
  });

  const watchedServiceType = watch("serviceType");

  // Sincronizar dados do formulário com o Redux
  useEffect(() => {
    const subscription = watch((data) => {
      dispatch(updateFormData(data as any));
    });
    return () => subscription.unsubscribe();
  }, [watch, dispatch]);

  const handleAddSkill = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      dispatch(addSkill(skill));
      setValue("skills", [...formData.skills, skill]);
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    dispatch(removeSkillAction(skillToRemove));
    const newSkills = formData.skills.filter(skill => skill !== skillToRemove);
    setValue("skills", newSkills);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      newFiles.forEach(file => {
        if (formData.files.length < 5) {
          dispatch(addFile(file));
        }
      });
      setValue("files", [...formData.files, ...newFiles].slice(0, 5));
    }
  };

  const handleRemoveFile = (index: number) => {
    dispatch(removeFileAction(index));
    const newFiles = formData.files.filter((_, i) => i !== index);
    setValue("files", newFiles);
  };

  const onSubmit = async (data: CreateProjectFormData) => {
    try {
      dispatch(setSubmitting(true));
      // Atualizar os dados no Redux antes de navegar
      dispatch(updateFormData(data));
      
      // Navegar para a página de pré-visualização
      navigate("/dashboard/projetos/preview");
    } catch (error) {
      console.error("Erro ao processar projeto:", error);
    } finally {
      dispatch(setSubmitting(false));
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1136px",
          margin: "0 auto",
          padding: "40px 16px",
        }}
      >
        {/* Voltar para panel de vagas */}
        <Box sx={{ mb: 4 }}>
          <Button
            variant="text"
            startIcon={<ArrowBack />}
            onClick={handleGoBack}
            sx={{
              color: (theme) => theme.palette.primary.main,
              textTransform: "none",
              fontSize: "16px",
              padding: 0,
              "&:hover": {
                backgroundColor: "transparent",
                textDecoration: "underline",
              },
            }}
          >
            Voltar para panel de vagas
          </Button>
        </Box>

        {/* Header */}
        <Box sx={{ textAlign: "left", mb: 5 }}>
          <PageTitle>Crie seu projeto</PageTitle>
          <Typography
            sx={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#001A3D",
              textAlign: "left",
            }}
          >
            Descreva seu projeto e encontre o profissional ideal!
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Seção 1: Qual serviço você precisa? */}
          <Box sx={{ mb: 5 }}>
            <SectionTitle>Qual serviço você precisa?</SectionTitle>
            
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <FieldLabel>Título do projeto*</FieldLabel>
                <StyledTextField
                  fullWidth
                  placeholder="Ex.: Preciso de um site..."
                  {...register("title")}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              </Grid>
              
              <Grid size={{ xs: 12, md: 6 }}>
                <FieldLabel>Estou procurando por...*</FieldLabel>
                <Controller
                  name="category"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <StyledAutocomplete
                      value={value || null}
                      onChange={(_, newValue) => {
                        onChange(newValue);
                      }}
                      inputValue={categoryFilter}
                      onInputChange={(_, newInputValue) => {
                        setCategoryFilter(newInputValue);
                      }}
                      options={categories}
                      filterOptions={(options, { inputValue }) =>
                        options.filter((option) =>
                          option.toLowerCase().includes(inputValue.toLowerCase())
                        )
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder="Ex.: Eletricista, Diarista, Designer Gráfico..."
                          error={!!errors.category}
                          helperText={errors.category?.message}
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
                        "& .MuiAutocomplete-inputRoot": {
                          padding: "4px 14px !important",
                        },
                      }}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </Box>

          <Divider sx={{ my: 5, borderColor: "#B0C7E6" }} />

          {/* Seção 2: Conte-nos mais sobre o seu projeto */}
          <Box sx={{ mb: 5 }}>
            <SectionTitle>Conte-nos mais sobre o seu projeto.</SectionTitle>
            
            <Grid container spacing={3}>
              {/* Coluna Esquerda - Descrição */}
              <Grid size={{ xs: 12, md: 6 }}>
                <FieldLabel>Descreva o que você precisa:</FieldLabel>
                <StyledTextField
                  fullWidth
                  multiline
                  rows={5}
                  placeholder='Ex.: "Preciso de um eletricista para instalar 3 ventiladores de teto e trocar a fiação de um cômodo. O material (fiação e ventiladores) já foi comprado." ou "Preciso de um logotipo moderno para minha cafeteria'
                  {...register("description")}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      alignItems: "flex-start",
                    },
                  }}
                />
              </Grid>

              {/* Coluna Direita - Upload de Arquivos */}
              <Grid size={{ xs: 12, md: 6 }}>
                <FieldLabel>Anexe fotos ou documentos (opcional):</FieldLabel>
                <input
                  type="file"
                  multiple
                  accept=".jpg,.png,.pdf,.docx"
                  onChange={handleFileUpload}
                  style={{ display: "none" }}
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Box
                    sx={{
                      backgroundColor: "#E6EDF7",
                      border: "1px solid #B0C7E6",
                      borderRadius: "12px",
                      padding: "20px 16px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "12px",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      minHeight: "140px",
                      "&:hover": {
                        backgroundColor: alpha("#E6EDF7", 0.8),
                      },
                    }}
                  >
                    <UploadButton
                      component="span"
                      startIcon={<Add />}
                      sx={{
                        padding: "24px",
                        minWidth: "auto",
                        width: "100%",
                        justifyContent: "center",
                      }}
                    >
                      Adicionar arquivos
                    </UploadButton>
                    <Typography
                      variant="body2"
                      sx={{ 
                        color: (theme) => theme.palette.primary.main,
                        fontSize: "14px",
                        textAlign: "center",
                        fontWeight: 400,
                        lineHeight: "1.171875em",
                      }}
                    >
                      Aceita .jpg, .png, .pdf, .docx, etc. - máx. 5 arquivos
                    </Typography>
                  </Box>
                </label>

                {formData.files.length > 0 && (
                  <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
                    {formData.files.map((file, index) => (
                      <Chip
                        key={index}
                        label={file.name}
                        onDelete={() => handleRemoveFile(index)}
                        sx={{ mb: 1 }}
                      />
                    ))}
                  </Stack>
                )}
              </Grid>
            </Grid>

            {/* Seção de Habilidades (full width abaixo) */}
            <Box sx={{ mt: 3 }}>
              <FieldLabel>Habilidades desejadas</FieldLabel>
              <StyledAutocomplete
                value={null}
                inputValue={skillFilter}
                onInputChange={(_, newInputValue) => {
                  setSkillFilter(newInputValue);
                }}
                onChange={(_, newValue) => {
                  if (newValue && typeof newValue === 'string' && !formData.skills.includes(newValue)) {
                    handleAddSkill(newValue);
                    setSkillFilter("");
                  }
                }}
                options={skillsOptions.filter(skill => !formData.skills.includes(skill))}
                filterOptions={(options, { inputValue }) =>
                  options.filter((option) =>
                    option.toLowerCase().includes(inputValue.toLowerCase())
                  )
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Ex.: Tecnologia, Sites, Programação..."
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
                  "& .MuiAutocomplete-inputRoot": {
                    padding: "4px 14px !important",
                  },
                }}
              />

              {formData.skills.length > 0 && (
                <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
                  {formData.skills.map((skill) => (
                    <SkillChip
                      key={skill}
                      label={skill}
                      onDelete={() => handleRemoveSkill(skill)}
                      deleteIcon={<Close />}
                    />
                  ))}
                </Stack>
              )}
              
              {errors.skills && (
                <Typography color="error" variant="caption" sx={{ mt: 1, display: "block" }}>
                  {errors.skills.message}
                </Typography>
              )}
            </Box>
          </Box>

          <Divider sx={{ my: 5, borderColor: "#B0C7E6" }} />

          {/* Seção 3: Prazo */}
          <Box sx={{ mb: 5 }}>
            <SectionTitle>Qual sua preferência de prazo?</SectionTitle>
            
            <Controller
              name="deadline"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  {...field}
                  row
                  sx={{ gap: 3, justifyContent: "space-between" }}
                >
                  <FormControlLabel
                    value="asap"
                    control={<Radio />}
                    label="O mais rápido possível"
                    sx={{ color: "#002C68" }}
                  />
                  <FormControlLabel
                    value="15-days"
                    control={<Radio />}
                    label="Nos próximos 15 dias"
                    sx={{ color: "#002C68" }}
                  />
                  <FormControlLabel
                    value="month"
                    control={<Radio />}
                    label="No próximo mês"
                    sx={{ color: "#002C68" }}
                  />
                  <FormControlLabel
                    value="flexible"
                    control={<Radio />}
                    label="Tenho flexibilidade"
                    sx={{ color: "#002C68" }}
                  />
                </RadioGroup>
              )}
            />
            {errors.deadline && (
              <Typography color="error" variant="caption" sx={{ mt: 1, display: "block" }}>
                {errors.deadline.message}
              </Typography>
            )}
          </Box>

          <Divider sx={{ my: 5, borderColor: "#B0C7E6" }} />

          {/* Seção 4: Contato */}
          <Box sx={{ mb: 5 }}>
            <SectionTitle>Como os profissionais entrarão em contato com você?</SectionTitle>
            
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <FieldLabel>Nome completo*</FieldLabel>
                <StyledTextField
                  fullWidth
                  {...register("fullName")}
                  error={!!errors.fullName}
                  helperText={errors.fullName?.message}
                />
              </Grid>
              
              <Grid size={{ xs: 12, md: 6 }}>
                <FieldLabel>E-mail*</FieldLabel>
                <StyledTextField
                  fullWidth
                  type="email"
                  {...register("email")}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#D9E4F3",
                    },
                  }}
                />
              </Grid>
              
              <Grid size={{ xs: 12, md: 6 }}>
                <FieldLabel>Contato*</FieldLabel>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field: { onChange, onBlur, value, name, ref } }) => (
                    <StyledTextField
                      name={name}
                      inputRef={ref}
                      fullWidth
                      value={value || ""}
                      onChange={(e) => handlePhoneChange(e, onChange)}
                      onBlur={onBlur}
                      error={!!errors.phone}
                      helperText={errors.phone?.message}
                      placeholder="(99) 9 9999-9999"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Box
                              sx={{
                                backgroundColor: (theme) => theme.palette.primary.main,
                                color: "#FCFDFF",
                                borderRadius: "100px",
                                padding: "8px 12px",
                                fontSize: "14px",
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                                cursor: "pointer",
                                marginLeft: "8px",
                              }}
                              onClick={(e) => {
                                e.preventDefault();
                                const menu = document.getElementById('country-menu');
                                if (menu) {
                                  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
                                }
                              }}
                            >
                              {countryCode}
                              <ArrowDropDown sx={{ fontSize: 16 }} />
                            </Box>
                            <Box
                              id="country-menu"
                              sx={{
                                position: "absolute",
                                top: "100%",
                                left: "8px",
                                zIndex: 1000,
                                backgroundColor: "#FCFDFF",
                                border: "1px solid #B0C7E6",
                                borderRadius: "8px",
                                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                                display: "none",
                                minWidth: "120px",
                                mt: 1,
                              }}
                            >
                              {countryOptions.map((option) => (
                                <Box
                                  key={option.code}
                                  sx={{
                                    padding: "8px 12px",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    "&:hover": {
                                      backgroundColor: "#E6EDF7",
                                    },
                                    "&:first-of-type": {
                                      borderTopLeftRadius: "8px",
                                      borderTopRightRadius: "8px",
                                    },
                                    "&:last-of-type": {
                                      borderBottomLeftRadius: "8px",
                                      borderBottomRightRadius: "8px",
                                    },
                                  }}
                                  onClick={() => {
                                    setCountryCode(option.code);
                                    const menu = document.getElementById('country-menu');
                                    if (menu) menu.style.display = 'none';
                                  }}
                                >
                                  <span style={{ fontSize: "14px", color: "#002C68" }}>
                                    {option.code}
                                  </span>
                                </Box>
                              ))}
                            </Box>
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </Box>

          <Divider sx={{ my: 5, borderColor: "#B0C7E6" }} />

          {/* Seção 5: Tipo de serviço */}
          <Box sx={{ mb: 5 }}>
            <SectionTitle>Tipo de serviço</SectionTitle>
            
            <Box>
              <FieldLabel>Onde o serviço será realizado?</FieldLabel>
              <Stack direction="row" spacing={3} sx={{ mt: 2 }}>
                <ServiceTypeButton
                  selected={watchedServiceType === "local"}
                  onClick={() => setValue("serviceType", "local")}
                  startIcon={<LocationOn />}
                  fullWidth
                >
                  Endereço físico
                </ServiceTypeButton>
                <ServiceTypeButton
                  selected={watchedServiceType === "remote"}
                  onClick={() => setValue("serviceType", "remote")}
                  startIcon={<DesktopWindows />}
                  fullWidth
                >
                  Remoto
                </ServiceTypeButton>
              </Stack>
              {errors.serviceType && (
                <Typography color="error" variant="caption" sx={{ mt: 1, display: "block" }}>
                  {errors.serviceType.message}
                </Typography>
              )}
            </Box>
          </Box>

          <Divider sx={{ my: 5, borderColor: "#B0C7E6" }} />

          {/* Botões de ação */}
          <Stack direction="row" justifyContent="flex-end" alignItems="center" sx={{ mt: 5 }}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<Send />}
              disabled={isSubmitting}
              sx={{
                background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                color: "#FCFDFF",
                textTransform: "none",
                fontSize: "20px",
                fontWeight: 600,
                padding: "16px 40px",
                borderRadius: "12px",
                minWidth: "240px",
                "&:hover": {
                  background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.dark} 100%)`,
                },
                "&:disabled": {
                  background: "#B0C7E6",
                  color: "#FCFDFF",
                },
              }}
            >
              {isSubmitting ? "Processando..." : "Revisar publicação"}
            </Button>
          </Stack>
        </form>
      </Box>
    </DashboardLayout>
  );
}
