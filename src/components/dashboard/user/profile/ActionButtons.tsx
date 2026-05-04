import {
  Box,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../../stores";
import { deleteAccount } from "../../../../stores/auth/authActions";
import { showToast, ToastSeverity } from "@/stores/toast";

interface ActionButtonsProps {
  onSave?: () => void;
  onDiscard?: () => void;
  isFormDirty?: boolean;
  isSaving?: boolean;
}

export default function ActionButtons({
  onSave,
  onDiscard,
  isFormDirty = false,
  isSaving = false,
}: ActionButtonsProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSave = () => {
    if (onSave) {
      onSave();
    }
  };

  const handleDiscard = () => {
    if (onDiscard) {
      onDiscard();
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setIsDeleting(true);
      await dispatch(deleteAccount()).unwrap();

      navigate("/");
    } catch (error) {
      console.error("Erro ao deletar conta:", error);
      dispatch(showToast({ message: "Erro ao deletar conta", severity: ToastSeverity.Error }));
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
    }
  };

  return (
    <>
      <Box sx={{ mt: 4, mb: 2 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}
        >
          {/* Save and Discard Buttons */}
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              onClick={handleSave}
              disabled={!isFormDirty || isSaving}
              sx={{
                bgcolor: "primary.main",
                color: "#fff",
                "&:hover": {
                  bgcolor: "secondary.dark",
                },
                "&:disabled": {
                  bgcolor: "grey.400",
                  color: "grey.600",
                },
                textTransform: "none",
                borderRadius: "8px",
              }}
            >
              {isSaving ? "Salvando..." : "Salvar alterações"}
            </Button>
            <Button
              variant="text"
              onClick={handleDiscard}
              disabled={!isFormDirty || isSaving}
              sx={{
                color: "primary.main",
                textDecoration: "underline",
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
                },
                "&:disabled": {
                  color: "grey.400",
                  textDecoration: "none",
                },
                textTransform: "none",
              }}
            >
              Descartar alterações
            </Button>
          </Stack>

          {/* Delete Account Button */}
          <Button
            variant="outlined"
            onClick={() => setDeleteDialogOpen(true)}
            sx={{
              color: "#dc3545",
              borderColor: "#dc3545",
              "&:hover": {
                bgcolor: "#dc3545",
                color: "#fff",
              },
              textTransform: "none",
              fontWeight: "bold",
              borderRadius: "8px",
            }}
          >
            Encerrar minha conta
          </Button>
        </Stack>
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" component="div">
            Excluir Conta
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita. Todos os seus
            dados sensíveis serão removidos permanentemente.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            sx={{ color: (theme) => theme.palette.primary.main }}
            disabled={isDeleting}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleDeleteAccount}
            variant="contained"
            disabled={isDeleting}
            sx={{
              bgcolor: "#dc3545",
              "&:hover": {
                bgcolor: "#c82333",
              },
            }}
          >
            {isDeleting ? "Excluindo..." : "Excluir Conta"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
