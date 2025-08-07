import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  Button,
  styled,
  IconButton,
} from "@mui/material";
import { Report, CloudUpload, Close, CheckCircle } from "@mui/icons-material";

interface ReportModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (reportData: ReportData) => void;
  isSubmitting?: boolean;
}

interface ReportData {
  reportType: string; // Tipo da denúncia
  description: string; // Descrição/detalhes da denúncia
  evidenceFile?: File | null; // Arquivo de evidência
  targetUserId?: number; // ID do usuário denunciado (opcional)
}

const StyledDialog = styled(Dialog)(() => ({
  "& .MuiDialog-paper": {
    backgroundColor: "#FCFDFF",
    borderRadius: "24px",
    padding: "40px",
    width: "800px",
    maxWidth: "90vw",
    maxHeight: "90vh",
    boxShadow: "4px 4px 12px 0px rgba(0, 0, 0, 0.2)",
    border: "1px solid #B0C7E6",
  },
}));

const HeaderFrame = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
  marginBottom: "24px",
}));

const ReportIcon = styled(Box)(() => ({
  width: "48px",
  height: "48px",
  backgroundColor: "#FFFFFF",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& .MuiSvgIcon-root": {
    fontSize: "32px",
    color: "#B3261E",
  },
}));

const Title = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 700,
  fontSize: "28px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "left",
  color: "#004AAD",
}));

const Description = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "18px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
  marginBottom: "24px",
}));

const OptionsContainer = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "12px",
  marginBottom: "24px",
}));

const RadioOption = styled(FormControlLabel)(() => ({
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "80px",
  padding: "8px 16px",
  margin: 0,
  display: "flex",
  alignItems: "center",
  gap: "8px",
  width: "fit-content",
  "& .MuiFormControlLabel-label": {
    fontFamily: "Roboto",
    fontWeight: 400,
    fontSize: "14px",
    lineHeight: "1.171875em",
    letterSpacing: "-2%",
    color: "#004AAD",
    paddingLeft: 0,
  },
  "& .MuiRadio-root": {
    padding: 0,
    color: "#004AAD",
    "&.Mui-checked": {
      color: "#004AAD",
    },
  },
}));

const SectionDivider = styled(Box)(() => ({
  width: "100%",
  height: "1px",
  backgroundColor: "#B0C7E6",
  marginBottom: "24px",
}));

const DetailsSection = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "stretch",
  gap: "16px",
  marginBottom: "24px",
}));

const SectionLabel = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "18px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "left",
  color: "#001A3D",
}));

const SectionSubtext = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "left",
  color: "#001A3D",
}));

const DetailsContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "stretch",
  alignSelf: "stretch",
  gap: "24px",
}));

const DetailsInputContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: "12px",
  flex: 1,
}));

const InputLabel = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#002C68",
}));

const StyledTextField = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#FCFDFF",
    borderRadius: "12px",
    border: "1px solid #B0C7E6",
    "& fieldset": {
      border: "none",
    },
    "&:hover fieldset": {
      border: "none",
    },
    "&.Mui-focused fieldset": {
      border: "none",
    },
  },
  "& .MuiOutlinedInput-input": {
    padding: "12px 16px",
    fontFamily: "Roboto",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "1.171875em",
    letterSpacing: "-2%",
    color: "#567BAD",
    "&::placeholder": {
      color: "#567BAD",
      opacity: 1,
    },
  },
}));

const UploadContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  flex: 1,
}));

const UploadBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "12px",
  padding: "20px 16px",
  backgroundColor: "#E6EDF7",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "#DDE7F2",
  },
}));

const UploadButton = styled(Button)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "8px",
  padding: "12px 24px",
  background: "linear-gradient(135deg, #004AAD 0%, #001E47 100%)",
  border: "1px solid #E6EDF7",
  borderRadius: "12px",
  color: "#FCFDFF",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  "&:hover": {
    background: "linear-gradient(135deg, #003D8F 0%, #001733 100%)",
  },
}));

const UploadHelper = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#004AAD",
}));

const ActionsContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "24px",
}));

const CancelButton = styled(Button)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  padding: "16px 32px",
  height: "56px",
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  color: "#004AAD",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  "&:hover": {
    backgroundColor: "#F5F8FC",
  },
}));

const ConfirmButton = styled(Button)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  padding: "16px 32px",
  height: "56px",
  background: "linear-gradient(135deg, #004AAD 0%, #001E47 100%)",
  border: "1px solid #E6EDF7",
  borderRadius: "12px",
  color: "#FCFDFF",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  "&:hover": {
    background: "linear-gradient(135deg, #003D8F 0%, #001733 100%)",
  },
}));

const ReviewContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignSelf: "stretch",
  gap: "24px",
  marginBottom: "24px",
}));

const ReviewItem = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
}));

const ConfirmationMessage = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#004AAD",
  marginBottom: "24px",
}));

const BackButton = styled(Button)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  padding: "16px 32px",
  height: "56px",
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  color: "#004AAD",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  "&:hover": {
    backgroundColor: "#F5F8FC",
  },
}));

const SuccessContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "24px",
  padding: "40px",
  textAlign: "center",
}));

const SuccessIcon = styled(Box)(() => ({
  width: "120px",
  height: "120px",
  backgroundColor: "#E8F5E8",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",
  "& .MuiSvgIcon-root": {
    fontSize: "64px",
    color: "#4CAF50",
  },
}));

const SuccessTitle = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 700,
  fontSize: "28px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#004AAD",
  marginBottom: "16px",
}));

const SuccessMessage = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "18px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
  marginBottom: "12px",
}));

const HelpLink = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
  "& a": {
    color: "#004AAD",
    textDecoration: "underline",
    cursor: "pointer",
    "&:hover": {
      textDecoration: "none",
    },
  },
}));

const CloseIconButton = styled(IconButton)(() => ({
  position: "absolute",
  top: "20px",
  right: "20px",
  backgroundColor: "#FFFFFF",
  color: "#B3261E",
  width: "36px",
  height: "36px",
  "&:hover": {
    backgroundColor: "#F5F5F5",
  },
}));

const reportReasons = [
  "Assédio ou Bullying",
  "Comportamento Ilegal", 
  "Conteúdo SPAM / Fraude",
  "Discurso de ódio",
  "Informação Falsa / Desinformação",
  "Propriedade Intelectual",
  "Outro:"
];

export default function ReportModal({ open, onClose, onSubmit, isSubmitting = false }: ReportModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [evidence, setEvidence] = useState<File[]>([]);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);

  const handleReasonChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedReason(event.target.value);
  };

  const handleDetailsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDetails(event.target.value);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setEvidence([...evidence, ...Array.from(event.target.files)]);
    }
  };

  const handleSubmit = () => {
    if (!selectedReason) return;
    
    if (!showConfirmation) {
      // Primeira etapa: mostrar confirmação
      setShowConfirmation(true);
    } else {
      // Segunda etapa: enviar dados e mostrar sucesso
      const reportData: ReportData = {
        reportType: selectedReason,
        description: details || "",
        evidenceFile: evidence.length > 0 ? evidence[0] : null, // Pegar apenas o primeiro arquivo
        targetUserId: undefined, // Para implementar futuramente se necessário
      };

      onSubmit(reportData);
      setShowSuccess(true);
    }
  };

  const handleBackToEdit = () => {
    setShowConfirmation(false);
  };

  const handleClose = () => {
    setSelectedReason("");
    setDetails("");
    setEvidence([]);
    setShowConfirmation(false);
    setShowSuccess(false);
    onClose();
  };

  return (
    <StyledDialog
      open={open}
      onClose={handleClose}
      maxWidth={false}
      aria-labelledby="report-modal-title"
    >
      <DialogContent sx={{ padding: 0, position: "relative" }}>
        {showSuccess ? (
          // Estado de sucesso
          <>
            <CloseIconButton onClick={handleClose} aria-label="fechar">
              <Close />
            </CloseIconButton>
            <SuccessContainer>
              <SuccessIcon>
                <CheckCircle />
              </SuccessIcon>
              <SuccessTitle>
                Denúncia Enviada com Sucesso!
              </SuccessTitle>
              <Box>
                <SuccessMessage>
                  Agradecemos sua ajuda em manter nossa comunidade segura. Nossa equipe analisará a denúncia o mais rápido possível.
                </SuccessMessage>
                <HelpLink>
                  Para mais informações sobre nossas políticas de comunidade, visite nossa <a href="#" onClick={(e) => { e.preventDefault(); /* Link para Central de Ajuda */ }}>Central de Ajuda</a>.
                </HelpLink>
              </Box>
            </SuccessContainer>
          </>
        ) : !showConfirmation ? (
          // Estado inicial do formulário
          <>
            {/* Header */}
            <HeaderFrame>
              <ReportIcon>
                <Report />
              </ReportIcon>
              <Title id="report-modal-title">
                Denunciar este conteúdo/lead
              </Title>
            </HeaderFrame>

            {/* Description */}
            <Description>
              Por favor, selecione o motivo que melhor descreve o problema. Suas denúncias são anônimas e nos ajudam a manter a segurança da comunidade.
            </Description>

            {/* Report Options */}
            <OptionsContainer>
              <RadioGroup 
                value={selectedReason} 
                onChange={handleReasonChange}
                sx={{ 
                  display: "flex", 
                  flexDirection: "row", 
                  flexWrap: "wrap", 
                  gap: "12px", 
                  width: "100%" 
                }}
              >
                {reportReasons.map((reason) => (
                  <RadioOption
                    key={reason}
                    value={reason}
                    control={<Radio />}
                    label={reason}
                  />
                ))}
              </RadioGroup>
            </OptionsContainer>

            <SectionDivider />

            {/* Additional Details Section */}
            <DetailsSection>
              <Box sx={{ display: "flex", flexDirection: "column", alignSelf: "stretch" }}>
                <SectionLabel>Conte-nos mais detalhes (opcional):</SectionLabel>
                <SectionSubtext>
                  Sua informação adicional pode nos ajudar a investigar o caso com mais precisão.
                </SectionSubtext>
              </Box>

              <DetailsContainer>
                <DetailsInputContainer>
                  <InputLabel>Explique o problema</InputLabel>
                  <StyledTextField
                    multiline
                    rows={4}
                    value={details}
                    onChange={handleDetailsChange}
                    placeholder="Descreva o que aconteceu ou o contexto relevante. Seja claro e objetivo."
                    fullWidth
                  />
                </DetailsInputContainer>

                <UploadContainer>
                  <InputLabel>Anexar evidências (capturas de tela, links, etc.)</InputLabel>
                  <UploadBox>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      style={{ display: "none" }}
                      id="evidence-upload"
                    />
                    <label htmlFor="evidence-upload" style={{ width: "100%" }}>
                      <UploadButton startIcon={<CloudUpload />} fullWidth>
                        Selecionar ou arrastar arquivo
                      </UploadButton>
                    </label>
                    <UploadHelper>
                      Ajude nossa equipe de moderação com provas visuais, se possível.
                    </UploadHelper>
                  </UploadBox>
                </UploadContainer>
              </DetailsContainer>
            </DetailsSection>

            <SectionDivider />

            {/* Action Buttons */}
            <ActionsContainer>
              <CancelButton onClick={handleClose}>
                Cancelar
              </CancelButton>
              <ConfirmButton 
                onClick={handleSubmit}
                disabled={!selectedReason || isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Confirmar"}
              </ConfirmButton>
            </ActionsContainer>
          </>
        ) : (
          // Estado de confirmação
          <>
            {/* Header */}
            <HeaderFrame>
              <ReportIcon>
                <Report />
              </ReportIcon>
              <Title id="report-modal-title">
                Revisar Denúncia
              </Title>
            </HeaderFrame>

            <SectionDivider />

            {/* Review Information */}
            <ReviewContainer>
              <ReviewItem>
                <strong>Motivo:</strong> {selectedReason}
              </ReviewItem>
              {details && (
                <ReviewItem>
                  <strong>Detalhes adicionais:</strong> {details}
                </ReviewItem>
              )}
              {evidence.length > 0 && (
                <ReviewItem>
                  <strong>Anexos:</strong> {evidence.map(file => file.name).join(", ")}
                </ReviewItem>
              )}
            </ReviewContainer>

            <SectionDivider />

            {/* Confirmation Message */}
            <ConfirmationMessage>
              Você está prestes a denunciar este conteúdo. Lembre-se que todas as denúncias são analisadas e mantidas em sigilo.
            </ConfirmationMessage>

            {/* Action Buttons */}
            <ActionsContainer>
              <BackButton onClick={handleBackToEdit}>
                Voltar para editar
              </BackButton>
              <ConfirmButton 
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Confirmar e enviar"}
              </ConfirmButton>
            </ActionsContainer>
          </>
        )}
      </DialogContent>
    </StyledDialog>
  );
}
