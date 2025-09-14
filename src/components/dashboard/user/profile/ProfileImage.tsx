import { Box, Avatar, Button, Stack, useTheme, useMediaQuery } from "@mui/material";
import { useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/stores";
import { updateUser } from "@/api/api";
import { showToast, ToastSeverity } from "@/stores/toast";
import { updateProfileImage } from "@/stores/auth/authActions";

export default function ProfileImage() {
  const user = useAppSelector((state) => state.auth.user);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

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
                bgcolor: "primary.dark",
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
    </Box>
  );
}
