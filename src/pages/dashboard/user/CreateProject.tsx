import {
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
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { createProjectSchema } from "@/schemas/projects/project";
import {
  FieldLabel,
  PageTitle,
  SectionTitle,
  StyledAutocomplete,
  StyledTextField,
  SkillChip,
  ServiceTypeButton,
  UploadButton,
} from "@/components/projects/styles";
import ProjectPreview from "@/components/projects/ProjectPreview/ProjectPreview";
import type { Skill } from "@/models/skill";
import type { FreelancerType } from "@/models/freelancerType";
import { getFreelancerTypes } from "@/stores/project/projectAction";
import { useDispatch } from "react-redux";

type CreateProjectFormData = z.infer<typeof createProjectSchema>;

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
  
  // Estado local para gerenciar o fluxo do formulário
  const [currentStep, setCurrentStep] = useState<"form" | "preview">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [freelancerTypes, setFreelancerTypes] = useState<FreelancerType[]>([]);
  
  const [availableSkills, setAvailableSkills] = useState<Skill[]>([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [countryCode, setCountryCode] = useState("+55");

  const dispatch = useDispatch();

  // Função para aplicar máscara de telefone
  const formatPhoneNumber = (value: string) => {
    // Remove tudo que não é número
    const cleanValue = value.replace(/\D/g, "");

    // Aplica a máscara (99) 9 9999-9999
    if (cleanValue.length <= 2) {
      return cleanValue;
    } else if (cleanValue.length <= 3) {
      return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2)}`;
    } else if (cleanValue.length <= 7) {
      return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(3)}`;
    } else {
      return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(
        3,
        7
      )}-${cleanValue.slice(7, 11)}`;
    }
  };

  // Função para formatar valor monetário
  const formatCurrency = (value: string) => {
    // Remove tudo que não é número
    const cleanValue = value.replace(/\D/g, "");

    if (!cleanValue) return "";

    // Converte para número e divide por 100 para ter os centavos
    const numericValue = parseInt(cleanValue) / 100;

    // Formata como moeda brasileira
    return numericValue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const handlePhoneChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    onChange: (value: string) => void
  ) => {
    const { value } = event.target;
    const formattedValue = formatPhoneNumber(value);
    onChange(formattedValue);
  };

  const handleBudgetChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    onChange: (value: number) => void
  ) => {
    const { value } = event.target;
    // Remove tudo que não é número
    const cleanValue = value.replace(/\D/g, "");

    if (!cleanValue) {
      onChange(0);
      return;
    }

    // Converte para número dividindo por 100 (para considerar centavos)
    const numericValue = parseInt(cleanValue) / 100;
    onChange(numericValue);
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
      title: "",
      freelancerTypeId: undefined,
      description: "",
      skills: [],
      deadline: "asap", // Definir "O mais rápido possível" como padrão
      budget: undefined,
      fullName: "Fernanda Monteiro", // Pré-preenchido como no design
      email: "fernandamonteiro@email.com.br", // Pré-preenchido como no design
      phone: "(91) 9 1234-5678", // Pré-preenchido como no design
      serviceType: undefined,
      files: [],
    },
  });

  const watchedServiceType = watch("serviceType");
  const watchedFreelancerTypeId = watch("freelancerTypeId");
  const watchedSkills = watch("skills") || [];
  const watchedFiles = watch("files") || [];
  const formData = watch(); // Para usar no ProjectPreview

  // Buscar tipos de freelancer da API
  useEffect(() => {
    const fetchFreelancerTypes = async () => {
      try {
        const types = await dispatch(getFreelancerTypes()).unwrap();
        setFreelancerTypes(types);
      } catch (error) {
        console.error("Erro ao buscar tipos de freelancer:", error);
      }
    };

    fetchFreelancerTypes();
  }, []);

  // Carregar dados do backend
  useEffect(() => {
    const allSkills: Skill[] = [];
    freelancerTypes.forEach((type) => {
      allSkills.push(...type.skills);
    });
    setAvailableSkills(allSkills);
  }, [freelancerTypes]);

  // Atualizar skills disponíveis quando categoria muda
  useEffect(() => {
    if (watchedFreelancerTypeId) {
      const selectedType = freelancerTypes.find((type) => type.id === watchedFreelancerTypeId);
      if (selectedType) {
        setAvailableSkills(selectedType.skills);
        // Limpar skills selecionadas que não pertencem a esta categoria
        const validSkills = watchedSkills.filter((skillId) =>
          selectedType.skills.some((skill) => skill.id === skillId)
        );
        if (validSkills.length !== watchedSkills.length) {
          setValue("skills", validSkills);
        }
      }
    }
  }, [watchedFreelancerTypeId, freelancerTypes, setValue, watchedSkills]);

  // Não precisamos mais sincronizar com Redux
  // useEffect foi removido

  const handleAddSkill = (skillId: number) => {
    if (!watchedSkills.includes(skillId)) {
      setValue("skills", [...watchedSkills, skillId]);
    }
  };

  const handleRemoveSkill = (skillToRemove: number) => {
    const newSkills = watchedSkills.filter((skillId) => skillId !== skillToRemove);
    setValue("skills", newSkills);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      const currentFiles = watch("files") || [];
      const updatedFiles = [...currentFiles, ...newFiles].slice(0, 5);
      setValue("files", updatedFiles);
    }
  };

  const handleRemoveFile = (index: number) => {
    const currentFiles = watch("files") || [];
    const newFiles = currentFiles.filter((_, i) => i !== index);
    setValue("files", newFiles);
  };

  const onSubmit = async (_data: CreateProjectFormData) => {
    try {
      setIsSubmitting(true);
      // Mudar para o step de preview
      setCurrentStep("preview");
    } catch (error) {
      console.error("Erro ao processar projeto:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditProject = () => {
    setCurrentStep("form");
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
          padding: "24px 16px", // Reduzido de 40px para 24px
        }}
      >
        {/* Voltar para panel de vagas */}
        <Box sx={{ mb: 2 }}> {/* Reduzido de mb: 4 para mb: 2 */}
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

        {/* Renderização condicional baseada no step atual */}
        {currentStep === "form" ? (
          <>
            {/* Header */}
            <Box sx={{ textAlign: "left", mb: 3 }}> {/* Reduzido de mb: 5 para mb: 3 */}
              <PageTitle>Crie seu projeto</PageTitle>
              <Typography
                sx={{
                  fontSize: "20px", // Reduzido de 24px para 20px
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
              <Box sx={{ mb: 3 }}> {/* Reduzido de mb: 5 para mb: 3 */}
                <SectionTitle>Qual serviço você precisa?</SectionTitle>

                <Grid container spacing={2}> {/* Reduzido de spacing={3} para spacing={2} */}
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
                      name="freelancerTypeId"
                      control={control}
                      render={({ field: { onChange, value } }) => (
                        <StyledAutocomplete
                          value={freelancerTypes.find((type) => type.id === value) || null}
                          onChange={(_, newValue) => {
                            onChange((newValue as FreelancerType)?.id || undefined);
                          }}
                          inputValue={categoryFilter}
                          onInputChange={(_, newInputValue) => {
                            setCategoryFilter(newInputValue);
                          }}
                          options={freelancerTypes}
                          getOptionLabel={(option) => (option as FreelancerType).name}
                          filterOptions={(options, { inputValue }) =>
                            options.filter((option) =>
                              (option as FreelancerType).name
                                .toLowerCase()
                                .includes(inputValue.toLowerCase())
                            )
                          }
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              placeholder="Ex.: Eletricista, Diarista, Designer Gráfico..."
                              error={!!errors.freelancerTypeId}
                              helperText={errors.freelancerTypeId?.message}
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

              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} /> {/* Reduzido de my: 5 para my: 3 */}

              {/* Seção 2: Conte-nos mais sobre o seu projeto */}
              <Box sx={{ mb: 3 }}> {/* Reduzido de mb: 5 para mb: 3 */}
                <SectionTitle>Conte-nos mais sobre o seu projeto.</SectionTitle>

                <Grid container spacing={2}> {/* Reduzido de spacing={3} para spacing={2} */}
                  {/* Coluna Esquerda - Descrição */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FieldLabel>Descreva o que você precisa:</FieldLabel>
                    <StyledTextField
                      fullWidth
                      multiline
                      rows={4}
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
                          "&:hover": {
                            backgroundColor: alpha("#E6EDF7", 0.8),
                          },
                        }}
                      >
                        <UploadButton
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

                    {watchedFiles.length > 0 && (
                      <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
                        {watchedFiles.map((file, index) => (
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
                  <FieldLabel>Habilidades desejadas (mínimo 2)*</FieldLabel>
                  <StyledAutocomplete
                    value={null}
                    inputValue={skillFilter}
                    onInputChange={(_, newInputValue) => {
                      setSkillFilter(newInputValue);
                    }}
                    onChange={(_, newValue) => {
                      if (newValue && !watchedSkills.includes((newValue as Skill).id)) {
                        handleAddSkill((newValue as Skill).id);
                        setSkillFilter("");
                      }
                    }}
                    options={availableSkills.filter((skill) => !watchedSkills.includes(skill.id))}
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
                          watchedFreelancerTypeId
                            ? "Ex.: Instalação Elétrica, Manutenção..."
                            : "Selecione uma categoria primeiro"
                        }
                        disabled={!watchedFreelancerTypeId}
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

                  {watchedSkills.length > 0 && (
                    <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
                      {watchedSkills.map((skillId) => {
                        const skill = availableSkills.find((s) => s.id === skillId);
                        return skill ? (
                          <SkillChip
                            key={skillId}
                            label={skill.name}
                            onDelete={() => handleRemoveSkill(skillId)}
                            deleteIcon={<Close />}
                          />
                        ) : null;
                      })}
                    </Stack>
                  )}

                  {errors.skills && (
                    <Typography color="error" variant="caption" sx={{ mt: 1, display: "block" }}>
                      {errors.skills.message}
                    </Typography>
                  )}
                </Box>
              </Box>

              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} /> {/* Reduzido de my: 5 para my: 3 */}

              {/* Seção 3: Prazo */}
              <Box sx={{ mb: 3 }}> {/* Reduzido de mb: 5 para mb: 3 */}
                <SectionTitle>Qual sua preferência de prazo?</SectionTitle>

                <Controller
                  name="deadline"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup {...field} row sx={{ gap: 3, justifyContent: "space-between" }}>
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

              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} /> {/* Reduzido de my: 5 para my: 3 */}

              {/* Seção 4: Orçamento */}
              <Box sx={{ mb: 3 }}> {/* Reduzido de mb: 5 para mb: 3 */}
                <SectionTitle>Qual é o seu orçamento para este projeto?</SectionTitle>

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FieldLabel>Orçamento*</FieldLabel>
                    <Controller
                      name="budget"
                      control={control}
                      render={({ field: { onChange, value } }) => (
                        <StyledTextField
                          fullWidth
                          placeholder="R$ 0,00"
                          value={value ? formatCurrency((value * 100).toString()) : ""}
                          onChange={(e) => handleBudgetChange(e, onChange)}
                          error={!!errors.budget}
                          helperText={errors.budget?.message}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Typography sx={{ color: (theme) => theme.palette.primary.main }}>
                                  R$
                                </Typography>
                              </InputAdornment>
                            ),
                          }}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </Box>

              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} /> {/* Reduzido de my: 5 para my: 3 */}

              {/* Seção 5: Contato */}
              <Box sx={{ mb: 3 }}> {/* Reduzido de mb: 5 para mb: 3 */}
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
                                    const menu = document.getElementById("country-menu");
                                    if (menu) {
                                      menu.style.display =
                                        menu.style.display === "block" ? "none" : "block";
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
                                        const menu = document.getElementById("country-menu");
                                        if (menu) menu.style.display = "none";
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

              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} /> {/* Reduzido de my: 5 para my: 3 */}

              {/* Seção 6: Tipo de serviço */}
              <Box sx={{ mb: 3 }}> {/* Reduzido de mb: 5 para mb: 3 */}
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
                    background: (theme) =>
                      `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    color: "#FCFDFF",
                    textTransform: "none",
                    fontSize: "15px",
                    fontWeight: 600,
                    padding: "16px 40px",
                    borderRadius: "12px",
                    minWidth: "240px",
                    "&:hover": {
                      background: (theme) =>
                        `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.dark} 100%)`,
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
          </>
        ) : (
          // Step de Preview
          <>
            {/* Header */}
            <Box sx={{ textAlign: "left", mb: 5 }}>
              <PageTitle>Detalhes do projeto</PageTitle>
              <Typography
                sx={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#001A3D",
                  textAlign: "left",
                }}
              >
                Os detalhes e especificações do seu projeto serão vistos desta forma após a conexão
                do profissional.
              </Typography>
            </Box>

            <Divider sx={{ mb: 5, borderColor: "#B0C7E6" }} />

            {/* Componente de Preview */}
            <ProjectPreview 
              onEdit={handleEditProject}
              formData={formData}
              freelancerTypes={freelancerTypes}
              isSubmitting={isSubmitting}
            />
          </>
        )}
      </Box>
    </DashboardLayout>
  );
}
