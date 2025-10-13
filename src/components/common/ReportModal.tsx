import React, { useState } from "react";
import {
  DialogContent,
  Box,
  RadioGroup,
  Radio,
  Typography,
  Stack,
  IconButton,
  Grid,
} from "@mui/material";
import { Report, CloudUpload, Close, CheckCircle, Error as ErrorIcon } from "@mui/icons-material";
import {
  ActionsContainer,
  BackButton,
  CancelButton,
  CloseIconButton,
  ConfirmationMessage,
  ConfirmButton,
  Description,
  DetailsContainer,
  DetailsInputContainer,
  DetailsSection,
  HeaderFrame,
  HelpLink,
  InputLabel,
  OptionsContainer,
  RadioOption,
  ReportIcon,
  ReviewContainer,
  ReviewItem,
  SectionDivider,
  SectionLabel,
  SectionSubtext,
  StyledDialog,
  StyledTextField,
  SuccessContainer,
  SuccessIcon,
  SuccessMessage,
  SuccessTitle,
  Title,
  UploadBox,
  UploadButton,
  UploadContainer,
  UploadHelper,
} from "../projects/reports/reports.style";
import { clearError } from "@/stores/complaint";
import { useAppDispatch, useAppSelector } from "@/stores";
import { closeReportModal } from "@/stores/modal/reportModalSlice";
import { createComplaint, mapReportModalDataToComplaintData } from "@/stores/complaint";
import { showToast, ToastSeverity } from "@/stores/toast";

interface ReportModalProps {
  jobId?: number; // ID do job para reportar (opcional, pode vir do estado global)
  userId?: number; // ID do usuário para reportar (opcional)
}

const reportReasons = [
  "Assédio ou Bullying",
  "Comportamento Ilegal",
  "Conteúdo SPAM / Fraude",
  "Discurso de ódio",
  "Informação Falsa / Desinformação",
  "Propriedade Intelectual",
  "Outro:",
];

export default function ReportModal({ jobId, userId }: ReportModalProps) {
  const dispatch = useAppDispatch();
  const { isOpen, targetJobId, targetUserId } = useAppSelector((state) => state.reportModal);
  const { isSubmitting, error } = useAppSelector((state) => state.complaint);

  // Usar o ID do job/usuário do estado global ou das props
  const finalJobId = targetJobId || jobId;
  const finalUserId = targetUserId || userId;

  const [selectedReason, setSelectedReason] = useState<string>("");
  const [details, setDetails] = useState<string>("");
  const [evidence, setEvidence] = useState<File[]>([]);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showError, setShowError] = useState<boolean>(false);

  const MAX_FILES = 5;

  const handleReasonChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedReason(event.target.value);
  };

  const handleDetailsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDetails(event.target.value);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);
      const totalFiles = evidence.length + newFiles.length;

      if (totalFiles > MAX_FILES) {
        dispatch(
          showToast({
            message: `Você pode enviar no máximo ${MAX_FILES} arquivos.`,
            severity: ToastSeverity.Error,
          })
        );
        return;
      }

      setEvidence([...evidence, ...newFiles]);
    }
    event.target.value = "";
  };

  const handleRemoveFile = (index: number) => {
    setEvidence(evidence.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const handleSubmit = async () => {
    if (!selectedReason) return;

    if (!showConfirmation) {
      // Primeira etapa: mostrar confirmação
      setShowConfirmation(true);
    } else {
      // Segunda etapa: enviar dados
      try {
        if (!finalJobId) {
          throw new Error("Nenhum projeto selecionado para denúncia");
        }

        const reportData = {
          reportType: selectedReason,
          description: details || "",
          files: evidence,
          targetUserId: finalUserId,
        };

        // Mapear os dados do modal para o formato da API
        const complaintData = mapReportModalDataToComplaintData(reportData);

        await dispatch(
          createComplaint({
            jobPostId: finalJobId,
            complaintData,
          })
        ).unwrap();

        setShowSuccess(true);
        setShowConfirmation(false);

        dispatch(
          showToast({
            message: "Denúncia enviada com sucesso!",
            severity: ToastSeverity.Success,
          })
        );

        // Fechar modal após sucesso
        setTimeout(() => {
          dispatch(closeReportModal());
        }, 2000);
      } catch (error: any) {
        console.error("Erro ao enviar denúncia:", error);
        setShowError(true);
        setShowConfirmation(false);
      }
    }
  };

  // Efeito para detectar quando há erro e mostrar estado de erro
  React.useEffect(() => {
    if (error && !isSubmitting) {
      setShowError(true);
      setShowConfirmation(false);
      setShowSuccess(false);
    }
  }, [error, isSubmitting]);

  // Efeito para limpar erros quando o modal abre
  React.useEffect(() => {
    if (isOpen) {
      dispatch(clearError());
    }
  }, [isOpen, dispatch]);

  const handleBackToEdit = () => {
    setShowConfirmation(false);
  };

  const handleClose = () => {
    setSelectedReason("");
    setDetails("");
    setEvidence([]);
    setShowConfirmation(false);
    setShowSuccess(false);
    setShowError(false);
    dispatch(clearError());
    dispatch(closeReportModal());
  };

  const handleTryAgain = () => {
    setShowError(false);
    setShowConfirmation(false);
    setShowSuccess(false);
  };

  return (
    <StyledDialog
      open={isOpen}
      onClose={handleClose}
      maxWidth={false}
      aria-labelledby="report-modal-title"
    >
      <DialogContent sx={{ padding: 0, position: "relative", overflowY: "visible" }}>
        {showError ? (
          // Estado de erro
          <>
            <CloseIconButton onClick={handleClose} aria-label="fechar">
              <Close />
            </CloseIconButton>
            <SuccessContainer>
              <SuccessIcon sx={{ color: "#d32f2f" }}>
                <ErrorIcon />
              </SuccessIcon>
              <SuccessTitle sx={{ color: "#d32f2f" }}>Falha ao Enviar Denúncia</SuccessTitle>
              <Box>
                <SuccessMessage>
                  {error || "Ocorreu um erro inesperado. Tente novamente."}
                </SuccessMessage>
                <HelpLink>
                  Se o problema persistir, entre em contato com nossa{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault(); /* Link para Central de Ajuda */
                    }}
                  >
                    Central de Ajuda
                  </a>
                  .
                </HelpLink>
              </Box>
              <ActionsContainer>
                <BackButton onClick={handleTryAgain}>Tentar Novamente</BackButton>
                <CancelButton onClick={handleClose}>Fechar</CancelButton>
              </ActionsContainer>
            </SuccessContainer>
          </>
        ) : showSuccess ? (
          // Estado de sucesso
          <>
            <CloseIconButton onClick={handleClose} aria-label="fechar">
              <Close />
            </CloseIconButton>
            <SuccessContainer>
              <SuccessIcon>
                <CheckCircle />
              </SuccessIcon>
              <SuccessTitle>Denúncia Enviada com Sucesso!</SuccessTitle>
              <Box>
                <SuccessMessage>
                  Agradecemos sua ajuda em manter nossa comunidade segura. Nossa equipe analisará a
                  denúncia o mais rápido possível.
                </SuccessMessage>
                <HelpLink>
                  Para mais informações sobre nossas políticas de comunidade, visite nossa{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault(); /* Link para Central de Ajuda */
                    }}
                  >
                    Central de Ajuda
                  </a>
                  .
                </HelpLink>
              </Box>
            </SuccessContainer>
          </>
        ) : !showConfirmation ? (
          // Estado inicial do formulário
          <>
            {/* Header */}
            <HeaderFrame
              sx={{
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <ReportIcon>
                <Report />
              </ReportIcon>
              <Title id="report-modal-title" sx={{ fontSize: { xs: "1.5rem", sm: "2rem" } }}>
                Denunciar este conteúdo/lead
              </Title>
            </HeaderFrame>

            {/* Description */}
            <Description sx={{ textAlign: "justify" }}>
              Por favor, selecione o motivo que melhor descreve o problema. Suas denúncias são
              anônimas e nos ajudam a manter a segurança da comunidade.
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
                  width: "100%",
                }}
              >
                {reportReasons.map((reason) => (
                  <RadioOption key={reason} value={reason} control={<Radio />} label={reason} />
                ))}
              </RadioGroup>
            </OptionsContainer>

            <SectionDivider />

            {/* Additional Details Section */}
            <DetailsSection>
              <Box sx={{ display: "flex", flexDirection: "column", alignSelf: "stretch" }}>
                <SectionLabel
                  sx={{
                    fontSize: { xs: "0.8rem", sm: "1rem" },
                    mb: "0.5rem",
                  }}
                >
                  Conte-nos mais detalhes (opcional):
                </SectionLabel>
                <SectionSubtext
                  sx={{
                    fontSize: { xs: "0.8rem", sm: "1rem" },
                  }}
                >
                  Sua informação adicional pode nos ajudar a investigar o caso com mais precisão.
                </SectionSubtext>
              </Box>

              <DetailsContainer
                sx={{
                  flexDirection: { xs: "column", md: "row", alignItems: "start" },
                  gap: { xs: "24px", md: "16px" },
                }}
              >
                <DetailsInputContainer sx={{ order: { xs: 1, md: 1 } }}>
                  <InputLabel>Explique o problema</InputLabel>
                  <StyledTextField
                    multiline
                    sx={{
                      "& .MuiInputBase-root": {
                        paddingX: { xs: "0.2rem", md: 1 },
                      },
                    }}
                    rows={4}
                    value={details}
                    onChange={handleDetailsChange}
                    placeholder="Descreva o que aconteceu ou o contexto relevante. Seja claro e objetivo."
                    fullWidth
                  />
                </DetailsInputContainer>

                <UploadContainer sx={{ order: { xs: 2, md: 2 } }}>
                  <InputLabel>Anexar evidências (capturas de tela, links, etc.)</InputLabel>
                  <UploadBox>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      style={{ display: "none" }}
                      id="evidence-upload"
                      disabled={evidence.length >= MAX_FILES}
                    />
                    <Box sx={{ width: "100%" }}>
                      <UploadButton
                        startIcon={<CloudUpload />}
                        fullWidth
                        disabled={evidence.length >= MAX_FILES}
                        onClick={() => document.getElementById("evidence-upload")?.click()}
                      >
                        Selecionar arquivos ({evidence.length}/{MAX_FILES})
                      </UploadButton>
                    </Box>
                    <UploadHelper>
                      Você pode enviar até {MAX_FILES} arquivos. Formatos aceitos: imagens, PDF,
                      DOC, DOCX.
                    </UploadHelper>
                  </UploadBox>
                </UploadContainer>
              </DetailsContainer>
              {evidence.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 600, color: "#00214E" }}>
                    Arquivos selecionados:
                  </Typography>
                  <Grid sx={{
                    display: "flex",
                  }} spacing={2} direction={'row'} flexWrap="wrap" gap={2}>
                    {evidence.map((file, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          width: {
                            xs: "100%",
                            sm: "calc(50% - 8px)",
                            md: "calc(33.33% - 10.66px)",
                            lg: "calc(25% - 12px)",
                          },
                          p: 1.5,
                          border: "1px solid #B0C7E6",
                          borderRadius: "8px",
                          backgroundColor: "#F8FAFC",
                        }}
                      >
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              fontSize: "14px",
                              fontWeight: 500,
                              color: "#00214E",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {file.name.slice(0, 10)}
                            {file.name.length > 10 ? "..." : ""}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              fontSize: "12px",
                              color: "#64748B",
                            }}
                          >
                            {formatFileSize(file.size)}
                          </Typography>
                        </Box>
                        <IconButton
                          size="small"
                          onClick={() => handleRemoveFile(index)}
                          sx={{
                            color: "#F44336",
                            "&:hover": {
                              backgroundColor: "rgba(244, 67, 54, 0.1)",
                            },
                          }}
                        >
                          <Close sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Box>
                    ))}
                  </Grid>
                </Box>
              )}
            </DetailsSection>

            <SectionDivider />

            {/* Action Buttons */}
            <ActionsContainer>
              <CancelButton onClick={handleClose}>Cancelar</CancelButton>
              <ConfirmButton
                onClick={handleSubmit}
                disabled={!selectedReason || isSubmitting}
                isSubmitting={isSubmitting}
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
              <Title id="report-modal-title">Revisar Denúncia</Title>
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
                  <strong>Anexos ({evidence.length}):</strong>
                  <Box component="ul" sx={{ mt: 1, pl: 2 }}>
                    {evidence.map((file, index) => (
                      <li key={index}>
                        {file.name} ({formatFileSize(file.size)})
                      </li>
                    ))}
                  </Box>
                </ReviewItem>
              )}
            </ReviewContainer>

            <SectionDivider />

            {/* Confirmation Message */}
            <ConfirmationMessage>
              Você está prestes a denunciar este conteúdo. Lembre-se que todas as denúncias são
              analisadas e mantidas em sigilo.
            </ConfirmationMessage>

            {/* Action Buttons */}
            <ActionsContainer>
              <BackButton onClick={handleBackToEdit}>Voltar para editar</BackButton>
              <ConfirmButton
                onClick={handleSubmit}
                disabled={isSubmitting}
                isSubmitting={isSubmitting}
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
