import {
  Box,
  Avatar,
  Button,
  Stack,
  useTheme,
  useMediaQuery,
  Badge,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { useState, useCallback } from "react";
import VerifiedIcon from "@mui/icons-material/Verified";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useAppDispatch, useAppSelector } from "@/stores";
import { showToast, ToastSeverity } from "@/stores/toast";
import { updateProfileImage, sendWhatsAppVerification, verifyWhatsAppCode } from "@/stores/auth/authActions";

export default function ProfileImage() {
  const user = useAppSelector((state) => state.auth.user);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Por favor, selecione apenas arquivos de imagem.");
        return;
      }

      // validar o tamanho do arquivo ao selecionar
      // o back ja faz isso porem é bom garantir não passar de 10mb por questões de desempenho em front
      if (file.size > 10 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 10MB.");
        return;
      }

      setSelectedFile(file);

      // preview da imagem selecionada
      setPreviewUrl(URL.createObjectURL(file));
    }
  }, []);

  const handleSaveImage = useCallback(async () => {
    if (!selectedFile) return;

    try {
      await dispatch(updateProfileImage({ image: selectedFile })).unwrap();

      if (previewUrl) {
        // isso aqui garante desempenho
        URL.revokeObjectURL(previewUrl);
      }

      setSelectedFile(null);
      setPreviewUrl(null);

      const fileInput = document.getElementById("fotoPerfil") as HTMLInputElement;
      if (fileInput) {
        fileInput.value = "";
      }

      dispatch(
        showToast({
          message: "Imagem de perfil atualizada com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
    } catch (error) {
      console.error("Erro ao fazer upload da imagem:", error);
      dispatch(
        showToast({
          message: "Erro ao fazer upload da imagem. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );
    }
  }, [selectedFile]);

  const handleRemoveImage = useCallback(() => {
    if (previewUrl) {
      // aqui tambem
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);

    const fileInput = document.getElementById("fotoPerfil") as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  }, [previewUrl]);

  const handleStartVerification = useCallback(async () => {
    try {
      await dispatch(sendWhatsAppVerification()).unwrap();
      setVerificationDialogOpen(true);
      dispatch(
        showToast({
          message: "Código de verificação enviado para seu WhatsApp!",
          severity: ToastSeverity.Success,
        })
      );
    } catch (error: any) {
      console.error("Erro ao iniciar verificação:", error);
      dispatch(
        showToast({
          message: error?.message || "Erro ao enviar código de verificação. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );
    }
  }, [dispatch]);

  const handleVerifyCode = useCallback(async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      dispatch(
        showToast({
          message: "O código deve ter 6 dígitos",
          severity: ToastSeverity.Error,
        })
      );
      return;
    }

    setIsVerifying(true);
    try {
      await dispatch(verifyWhatsAppCode(verificationCode)).unwrap();
      dispatch(
        showToast({
          message: "WhatsApp verificado com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
      setVerificationDialogOpen(false);
    } catch (error: any) {
      console.error("Erro ao verificar código:", error);
      dispatch(
        showToast({
          message: error?.message || "Código inválido ou expirado. Tente novamente.",
          severity: ToastSeverity.Error,
        })
      );
    } finally {
      setIsVerifying(false);
    }
  }, [verificationCode, dispatch]);

  const displayImageUrl = previewUrl || user?.profile_image_path || "";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: isMobile ? "center" : "center",
        flexDirection: isMobile ? "column" : "row",
        p: 3,
        pb: 0,
        pl: 0,
        gap: isMobile ? 2 : 0,
      }}
    >
      <Badge
        overlap="circular"
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        badgeContent={
          user?.whatsapp_verified ? (
            <Tooltip title="WhatsApp Verificado">
              <Box
                sx={{
                  bgcolor: "success.main",
                  borderRadius: "50%",
                  p: 0.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <VerifiedIcon sx={{ color: "white", fontSize: 16 }} />
              </Box>
            </Tooltip>
          ) : (
            <Tooltip title="Verificar WhatsApp">
              <IconButton
                onClick={handleStartVerification}
                sx={{
                  bgcolor: "warning.main",
                  "&:hover": { bgcolor: "warning.dark" },
                  width: 22,
                  height: 22,
                }}
              >
                <WhatsAppIcon sx={{ color: "white", fontSize: 14 }} />
              </IconButton>
            </Tooltip>
          )
        }
      >
        <Avatar
          sx={{
            width: { xs: 80, md: 90 },
            height: { xs: 80, md: 90 },
            mb: isMobile ? 1 : 2,
            bgcolor: "primary.main",
            fontSize: { xs: "2.5rem", md: "3rem" },
            mr: isMobile ? 0 : "30px",
          }}
          src={displayImageUrl}
        >
          {!displayImageUrl && user?.name?.charAt(0)?.toUpperCase()}
        </Avatar>
      </Badge>

      <Stack
        direction={isMobile ? "column" : "row"}
        spacing={isMobile ? 1 : 2}
        alignItems="center"
        sx={{ width: isMobile ? "100%" : "auto" }}
      >
        <Button
          variant="outlined"
          component="label"
          sx={{
            bgcolor: "transparent",
            color: "primary.main",
            "&:hover": {
              bgcolor: "primary.main",
              color: "white",
            },
            textTransform: "none",
            textDecoration: "underline",
            fontWeight: "bold",
            fontSize: { xs: "0.875rem", md: "0.875rem" },
            padding: { xs: "8px 16px", md: "6px 16px" },
            width: isMobile ? "200px" : "auto",
          }}
        >
          Escolher Foto
          <input
            type="file"
            hidden
            accept="image/*"
            name="fotoPerfil"
            id="fotoPerfil"
            onChange={handleFileSelect}
          />
        </Button>

        <Button
          variant="text"
          onClick={handleRemoveImage}
          sx={{
            color: "primary.main",
            bgcolor: "transparent",
            textTransform: "none",
            fontSize: { xs: "0.875rem", md: "0.875rem" },
            padding: { xs: "8px 16px", md: "6px 16px" },
            width: isMobile ? "200px" : "auto",
          }}
        >
          Remover foto
        </Button>

        {selectedFile && (
          <Button
            variant="contained"
            onClick={handleSaveImage}
            sx={{
              bgcolor: "primary.main",
              color: "white",
              textTransform: "none",
              "&:hover": {
                bgcolor: "secondary.dark",
              },
            }}
          >
            Salvar Foto
          </Button>
        )}
      </Stack>

      {selectedFile && (
        <Box sx={{ mt: 1, fontSize: "0.875rem", color: "text.secondary", ml: 1 }}>
          Arquivo selecionado: {selectedFile.name}
        </Box>
      )}

      <Dialog open={verificationDialogOpen} onClose={() => setVerificationDialogOpen(false)}>
        <DialogTitle>Verificar WhatsApp</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <TextField
              autoFocus
              label="Código de Verificação"
              type="text"
              fullWidth
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="Digite o código de 6 dígitos"
              inputProps={{ maxLength: 6 }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setVerificationDialogOpen(false)}>Cancelar</Button>
          <Button 
            onClick={handleVerifyCode} 
            variant="contained" 
            disabled={verificationCode.length !== 6 || isVerifying}
          >
            {isVerifying ? "Verificando..." : "Verificar"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
