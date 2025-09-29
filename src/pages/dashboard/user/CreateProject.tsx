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
import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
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
import { useAppSelector, useAppDispatch } from "@/stores";
import { showToast, ToastSeverity } from "@/stores/toast";
import { useDebounce } from "@/hooks/useDebounce";

type CreateProjectFormData = z.infer<typeof createProjectSchema>;

const MAX_DESCRIPTION_LENGTH = createProjectSchema.shape.description.maxLength || 100;
const MIN_DESCRIPTION_LENGTH = createProjectSchema.shape.description.minLength || 20;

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

  // Estado local para gerenciar o fluxo do formulário
  const [currentStep, setCurrentStep] = useState<"form" | "preview">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [availableSkills, setAvailableSkills] = useState<Skill[]>([]);
  const [countryCode, setCountryCode] = useState("+55");
  const [skillInputValue, setSkillInputValue] = useState("");
  const descriptionLengthRef = useRef(0);
  const [descriptionLength, setDescriptionLength] = useState(0);
  const descriptionTimer = useRef<NodeJS.Timeout | null>(null);

  const freelancerTypes = useAppSelector((state) => state.project.freelancerTypes);
  const user = useAppSelector((state) => state.auth?.user);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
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
      fullName: "", // Pré-preenchido como no design
      email: "", // Pré-preenchido como no design
      phone: "", // Pré-preenchido como no design
      serviceType: undefined,
      targetType: "person", // Definir "Pessoa física" como padrão
      files: [],
      experiencie: "all", // Definir "Todos" como padrão
    },
  });

  // Usar useWatch otimizado em vez de múltiplos watch()
  const [serviceType, freelancerTypeId, skills, files] = useWatch({
    control,
    name: ["serviceType", "freelancerTypeId", "skills", "files"],
  });

  // Funções memoizadas para evitar re-criação a cada render
  const formatPhoneNumber = useCallback((value: string) => {
    const cleanValue = value.replace(/\D/g, "");
    if (cleanValue.length <= 2) return cleanValue;
    if (cleanValue.length <= 3) return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2)}`;
    if (cleanValue.length <= 7)
      return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(3)}`;
    return `(${cleanValue.slice(0, 2)}) ${cleanValue.slice(2, 3)} ${cleanValue.slice(
      3,
      7
    )}-${cleanValue.slice(7, 11)}`;
  }, []);

  const formatCurrency = useCallback((value: number) => {
    if (!value || value === 0) return "";
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }, []);

  const handlePhoneChange = useCallback(
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      onChange: (value: string) => void
    ) => {
      const { value } = event.target;
      const formattedValue = formatPhoneNumber(value);
      onChange(formattedValue);
    },
    [formatPhoneNumber]
  );

  const handleBudgetChange = useCallback(
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      onChange: (value: number) => void
    ) => {
      const { value } = event.target;
      const cleanValue = value.replace(/\D/g, "");
      if (!cleanValue) {
        onChange(0);
        return;
      }
      const numericValue = parseInt(cleanValue) / 100;
      onChange(numericValue);
    },
    []
  );

  const [formData, setFormData] = useState<CreateProjectFormData | null>(null);

  // Memoização dos skills disponíveis baseado na categoria selecionada
  const filteredAvailableSkills = useMemo(() => {
    if (freelancerTypeId) {
      const selectedType = freelancerTypes.find((type) => type.id === freelancerTypeId);
      return selectedType ? selectedType.skills : [];
    }

    // Se não há categoria selecionada, retorna todos os skills
    const allSkills: Skill[] = [];
    freelancerTypes.forEach((type) => {
      allSkills.push(...type.skills);
    });
    return allSkills;
  }, [freelancerTypes, freelancerTypeId]);

  // Atualizar skills disponíveis localmente (sem watch problemático)
  useEffect(() => {
    console.log("Atualizando skills disponíveis...");

    setAvailableSkills(filteredAvailableSkills);
  }, [filteredAvailableSkills]);

  // Limpar skills inválidas apenas quando a categoria muda (sem dependência de skills)
  useEffect(() => {
    console.log("Categoria mudou, validando skills...");

    if (freelancerTypeId && skills?.length) {
      const selectedType = freelancerTypes.find((type) => type.id === freelancerTypeId);
      if (selectedType) {
        const validSkills = (skills || []).filter((skillId) =>
          selectedType.skills.some((skill) => skill.id === skillId)
        );
        if (validSkills.length !== (skills || []).length) {
          setValue("skills", validSkills);
        }
      }
    }
  }, [freelancerTypeId, freelancerTypes]);

  // Preencher campos com dados do usuário logado
  useEffect(() => {
    console.log("Preenchendo dados do usuário...");

    if (user) {
      // Preencher apenas se os campos estiverem vazios
      if (!watch("fullName") && user.name) {
        setValue("fullName", user.name);
      }
      if (!watch("email") && user.email) {
        setValue("email", user.email);
      }
      if (!watch("phone") && user.phone) {
        setValue("phone", user.phone);
      }
    }
  }, [user]);

  // const updateDescriptionLength = useDebounce(() => {
  //   setDescriptionLength(description.length);
  // }, 300);

  // useEffect(() => {
  //   console.log("Descrição mudou, atualizando contagem de caracteres...");

  //   updateDescriptionLength();
  // }, [description]);

  const handleAddSkill = useCallback(
    (skillId: number) => {
      const currentSkills = skills || [];
      if (!currentSkills.includes(skillId)) {
        setValue("skills", [...currentSkills, skillId]);
      }
    },
    [skills]
  );

  const handleRemoveSkill = useCallback(
    (skillToRemove: number) => {
      const currentSkills = skills || [];
      const newSkills = currentSkills.filter((skillId) => skillId !== skillToRemove);
      setValue("skills", newSkills);
    },
    [skills]
  );

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files) {
        const newFiles = Array.from(event.target.files);
        const currentFiles = files || [];
        const updatedFiles = [...currentFiles, ...newFiles].slice(0, 5);
        setValue("files", updatedFiles);
      }
    },
    [files]
  );

  const handleRemoveFile = useCallback(
    (index: number) => {
      const currentFiles = files || [];
      const newFiles = currentFiles.filter((_, i) => i !== index);
      setValue("files", newFiles);
    },
    [files]
  );

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validar o formulário
    const isValid = await trigger();

    if (!isValid) {
      dispatch(
        showToast({
          message: "Por favor, corrija os erros no formulário antes de continuar.",
          severity: ToastSeverity.Error,
        })
      );
      return;
    }

    // Se válido, chamar handleSubmit
    handleSubmit(onSubmit)(e);
  };

  const onSubmit = async (_data: CreateProjectFormData) => {
    // Verificar se o usuário tem o estado preenchido
    if (!user?.state || user.state.trim() === "") {
      dispatch(
        showToast({
          message: "Você precisa preencher seu estado no perfil antes de criar um projeto.",
          severity: ToastSeverity.Error,
        })
      );
      return; // Não prossegue se o estado não estiver preenchido
    }

    try {
      setIsSubmitting(true);
      setFormData(_data);
      // Mudar para o step de preview
      setCurrentStep("preview");
    } catch (error) {
      console.error("Erro ao processar projeto:", error);
      dispatch(
        showToast({
          message: "Ocorreu um erro ao processar o projeto. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );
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

  console.log("Renderizando", Math.random());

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
        <Box sx={{ mb: 2 }}>
          {" "}
          {/* Reduzido de mb: 4 para mb: 2 */}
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
            <Box sx={{ textAlign: "left", mb: 3 }}>
              {" "}
              {/* Reduzido de mb: 5 para mb: 3 */}
              <PageTitle>Crie seu projeto</PageTitle>
              <Typography
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#001A3D",
                  textAlign: "left",
                }}
              >
                Descreva seu projeto e encontre o profissional ideal!
              </Typography>
            </Box>

            <form onSubmit={handleFormSubmit}>
              <Box sx={{ mb: 3 }}>
                <SectionTitle>Qual serviço você precisa?</SectionTitle>

                <Grid container spacing={2}>
                  {" "}
                  {/* Reduzido de spacing={3} para spacing={2} */}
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
                              padding: "20px 14px !important",
                            },
                          }}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </Box>
              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} />
              {/* Seção 2: Para quem é o serviço */}
              <Box sx={{ mb: 3 }}>
                <SectionTitle>Para quem é o serviço?</SectionTitle>
                <Controller
                  name="targetType"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup
                      {...field}
                      row
                      sx={{
                        gap: {
                          xs: 1,
                          md: 3,
                        },
                        justifyContent: "flex-start",
                        mt: 2,
                      }}
                    >
                      <FormControlLabel
                        value="person"
                        control={<Radio />}
                        label="Pessoa física (prestador de serviço individual)"
                        sx={{
                          color: "#002C68",
                          border: "1px solid #E1E5E9",
                          borderRadius: "8px",
                          margin: "4px 8px 4px 0",
                          padding: "12px 16px",
                          minWidth: "280px",
                          "&:hover": {
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      />
                      <FormControlLabel
                        value="enterprise"
                        control={<Radio />}
                        label="Empresa (pessoa jurídica)"
                        sx={{
                          color: "#002C68",
                          border: "1px solid #E1E5E9",
                          borderRadius: "8px",
                          margin: "4px 0",
                          padding: "12px 16px",
                          minWidth: "280px",
                          "&:hover": {
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      />
                    </RadioGroup>
                  )}
                />
                {errors.targetType && (
                  <Typography color="error" variant="caption" sx={{ mt: 1, display: "block" }}>
                    {errors.targetType.message}
                  </Typography>
                )}
              </Box>
              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} />{" "}
              {/* Reduzido de my: 5 para my: 3 */}
              {/* Seção 3: Conte-nos mais sobre o seu projeto */}
              <Box sx={{ mb: 3 }}>
                {" "}
                {/* Reduzido de mb: 5 para mb: 3 */}
                <SectionTitle>Conte-nos mais sobre o seu projeto.</SectionTitle>
                <Grid container spacing={2}>
                  {" "}
                  {/* Reduzido de spacing={3} para spacing={2} */}
                  {/* Coluna Esquerda - Descrição */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FieldLabel>Descreva o que você precisa:</FieldLabel>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#6B7280",
                        fontSize: "14px",
                        mb: 1,
                        lineHeight: 1.5,
                      }}
                    >
                      Uma boa descrição deve incluir: detalhes específicos do serviço, materiais
                      necessários, localização aproximada, e expectativas do resultado final.
                    </Typography>
                    <StyledTextField
                      {...register("description")}
                      fullWidth
                      multiline
                      rows={4}
                      placeholder="Escreva aqui sua descrição..."
                      error={!!errors.description}
                      inputProps={{ maxLength: MAX_DESCRIPTION_LENGTH }}
                      helperText={
                        errors.description?.message || (
                          <Typography
                            variant="caption"
                            sx={{
                              color: descriptionLength >= MAX_DESCRIPTION_LENGTH ? "#EF4444" : descriptionLength >= 100 ? "#16A34A" : "#6B7280",
                              fontSize: "12px",
                            }}
                          >
                            {descriptionLength}/{MAX_DESCRIPTION_LENGTH} caracteres (mínimo {MIN_DESCRIPTION_LENGTH})
                          </Typography>
                        )
                      }
                      onChange={(e) => {
                        register("description").onChange(e);
                        descriptionLengthRef.current = e.target.value.length;

                        if (descriptionTimer.current) {
                          clearTimeout(descriptionTimer.current);
                        }

                        descriptionTimer.current = setTimeout(() => {
                          setDescriptionLength(descriptionLengthRef.current);
                        }, 100);
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          alignItems: "flex-start",
                        },
                        "& .MuiFormHelperText-root": {
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          margin: "3px 14px 0",
                        },
                      }}
                    />
                  </Grid>
                  {/* Coluna Direita - Upload de Arquivos */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <FieldLabel>Anexe fotos ou documentos (opcional):</FieldLabel>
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
                      onClick={() => document.getElementById("file-upload")?.click()}
                    >
                      <input
                        type="file"
                        multiple
                        accept=".jpg,.png,.pdf,.docx"
                        onChange={handleFileUpload}
                        style={{ display: "none" }}
                        id="file-upload"
                      />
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

                    {(files || []).length > 0 && (
                      <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
                        {(files || []).map((file, index) => (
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
                    inputValue={skillInputValue}
                    onInputChange={(_, newInputValue) => setSkillInputValue(newInputValue)}
                    onChange={(_, newValue) => {
                      if (newValue && !(skills || []).includes((newValue as Skill).id)) {
                        handleAddSkill((newValue as Skill).id);
                        setSkillInputValue("");
                      }
                    }}
                    options={availableSkills.filter((skill) => !(skills || []).includes(skill.id))}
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
                          freelancerTypeId
                            ? "Ex.: Instalação Elétrica, Manutenção..."
                            : "Selecione uma categoria primeiro"
                        }
                        disabled={!freelancerTypeId}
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

                  {(skills || []).length > 0 && (
                    <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap" }}>
                      {(skills || []).map((skillId) => {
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
              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} />{" "}
              {/* Reduzido de my: 5 para my: 3 */}
              {/* Seção 3: Prazo */}
              <Box sx={{ mb: 3 }}>
                {" "}
                {/* Reduzido de mb: 5 para mb: 3 */}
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
              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} />{" "}
              {/* Reduzido de my: 5 para my: 3 */}
              {/* Seção 4: Orçamento */}
              <Box sx={{ mb: 3 }}>
                {" "}
                {/* Reduzido de mb: 5 para mb: 3 */}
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
                          placeholder="0,00"
                          value={value ? formatCurrency(value).replace("R$", "").trim() : ""}
                          onChange={(e) => handleBudgetChange(e, onChange)}
                          error={!!errors.budget}
                          helperText={errors.budget?.message}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Typography
                                  sx={{
                                    color: (theme) => theme.palette.primary.main,
                                    /* marginRight: "8px", */
                                    marginLeft: "15px",
                                  }}
                                >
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
              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} />{" "}
              {/* Seção 4.5: Nível de Experiência */}
              <Box sx={{ mb: 3 }}>
                <SectionTitle>Qual o nível de experiência exigido?</SectionTitle>
                <Controller
                  name="experiencie"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup
                      {...field}
                      sx={{
                        flexDirection: "column",
                        gap: 1,
                        mt: 2,
                      }}
                    >
                      <FormControlLabel
                        value="assistant"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography sx={{ fontWeight: 600, color: "#001A3D" }}>
                              Assistente
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#666" }}>
                              Profissionais em início de carreira ou estagiários
                            </Typography>
                          </Box>
                        }
                        sx={{
                          border: "1px solid #E1E5E9",
                          borderRadius: "8px",
                          margin: "4px 0",
                          padding: "12px",
                          "&:hover": {
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      />
                      <FormControlLabel
                        value="junior"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography sx={{ fontWeight: 600, color: "#001A3D" }}>
                              Júnior
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#666" }}>
                              Até 2 anos de experiência
                            </Typography>
                          </Box>
                        }
                        sx={{
                          border: "1px solid #E1E5E9",
                          borderRadius: "8px",
                          margin: "4px 0",
                          padding: "12px",
                          "&:hover": {
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      />
                      <FormControlLabel
                        value="mid"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography sx={{ fontWeight: 600, color: "#001A3D" }}>
                              Pleno
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#666" }}>
                              Entre 3 e 5 anos de experiência
                            </Typography>
                          </Box>
                        }
                        sx={{
                          border: "1px solid #E1E5E9",
                          borderRadius: "8px",
                          margin: "4px 0",
                          padding: "12px",
                          "&:hover": {
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      />
                      <FormControlLabel
                        value="senior"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography sx={{ fontWeight: 600, color: "#001A3D" }}>
                              Sênior
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#666" }}>
                              Mais de 5 anos de experiência
                            </Typography>
                          </Box>
                        }
                        sx={{
                          border: "1px solid #E1E5E9",
                          borderRadius: "8px",
                          margin: "4px 0",
                          padding: "12px",
                          "&:hover": {
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      />
                      <FormControlLabel
                        value="all"
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography sx={{ fontWeight: 600, color: "#001A3D" }}>
                              Todos
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#666" }}>
                              Qualquer nível de experiência
                            </Typography>
                          </Box>
                        }
                        sx={{
                          border: "1px solid #E1E5E9",
                          borderRadius: "8px",
                          margin: "4px 0",
                          padding: "12px",
                          "&:hover": {
                            backgroundColor: "#F8FAFC",
                          },
                        }}
                      />
                    </RadioGroup>
                  )}
                />
                {errors.experiencie && (
                  <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                    {errors.experiencie.message}
                  </Typography>
                )}
              </Box>
              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} />{" "}
              {/* Reduzido de my: 5 para my: 3 */}
              {/* Seção 5: Contato */}
              <Box sx={{ mb: 3 }}>
                {" "}
                {/* Reduzido de mb: 5 para mb: 3 */}
                <SectionTitle>Como os profissionais entrarão em contato com você?</SectionTitle>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12 }}>
                    <FieldLabel>Nome completo*</FieldLabel>
                    <StyledTextField
                      fullWidth
                      disabled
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
                      disabled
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
              <Divider sx={{ my: 3, borderColor: "#B0C7E6" }} />{" "}
              {/* Reduzido de my: 5 para my: 3 */}
              {/* Seção 6: Tipo de serviço */}
              <Box sx={{ mb: 3 }}>
                {" "}
                {/* Reduzido de mb: 5 para mb: 3 */}
                <SectionTitle>Tipo de serviço</SectionTitle>
                <Box>
                  <FieldLabel>Onde o serviço será realizado?</FieldLabel>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={3} sx={{ mt: 2 }}>
                    <ServiceTypeButton
                      selected={serviceType === "local"}
                      onClick={() => setValue("serviceType", "local")}
                      startIcon={<LocationOn />}
                      fullWidth
                    >
                      Endereço físico
                    </ServiceTypeButton>
                    <ServiceTypeButton
                      selected={serviceType === "remote"}
                      onClick={() => setValue("serviceType", "remote")}
                      startIcon={<DesktopWindows />}
                      fullWidth
                    >
                      Remoto
                    </ServiceTypeButton>
                  </Stack>
                  <Typography
                    variant="body2"
                    sx={{
                      mt: { xs: 2, sm: 0 },
                      textAlign: { xs: "center", sm: "left" },
                      color: "#6B7280",
                    }}
                  >
                    Escolha o tipo de serviço que melhor se adequa às suas necessidades.
                  </Typography>
                  {errors.serviceType && (
                    <Typography color="error" variant="caption" sx={{ mt: 1, display: "block" }}>
                      {errors.serviceType.message}
                    </Typography>
                  )}
                </Box>
              </Box>
              <Divider sx={{ my: 5, borderColor: "#B0C7E6" }} />
              {/* Botões de ação */}
              <Stack
                direction={{ xs: "column-reverse", sm: "row" }}
                justifyContent="flex-end"
                alignItems="center"
                sx={{
                  mt: 5,
                  gap: {
                    xs: 2,
                    sm: 0,
                  },
                }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Send />}
                  disabled={isSubmitting || !user?.state || user.state.trim() === ""}
                  sx={{
                    background: (theme) =>
                      `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
                    color: "#FCFDFF",
                    textTransform: "none",
                    fontSize: "15px",
                    fontWeight: 600,
                    padding: "16px 40px",
                    borderRadius: "12px",
                    minWidth: "240px",
                    "&:hover": {
                      background: (theme) =>
                        `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
                    },
                    "&:disabled": {
                      background: "#B0C7E6",
                      color: "#FCFDFF",
                    },
                  }}
                >
                  {isSubmitting
                    ? "Processando..."
                    : !user?.state || user.state.trim() === ""
                    ? "Atualize seu estado no perfil"
                    : "Revisar publicação"}
                </Button>
                {(!user?.state || user.state.trim() === "") && !isSubmitting && (
                  <Typography
                    variant="body2"
                    sx={{
                      mt: 1,
                      color: "#666",
                      fontSize: "14px",
                      textAlign: "center",
                      maxWidth: "300px",
                    }}
                  >
                    Para criar um projeto, você precisa atualizar seu estado na página de perfil.
                  </Typography>
                )}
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
