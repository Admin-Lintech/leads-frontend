import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import { Warning, Delete, Block } from "@mui/icons-material";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  variant?: "danger" | "warning" | "info";
  icon?: React.ReactNode;
}

export default function ConfirmationModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  isLoading = false,
  variant = "danger",
  icon,
}: ConfirmationModalProps) {
  const getVariantColors = () => {
    switch (variant) {
      case "danger":
        return {
          iconColor: "#dc3545",
          buttonBg: "#dc3545",
          buttonHover: "#c82333",
        };
      case "warning":
        return {
          iconColor: "#ff9800",
          buttonBg: "#ff9800",
          buttonHover: "#f57c00",
        };
      case "info":
        return {
          iconColor: "#2196f3",
          buttonBg: "#2196f3",
          buttonHover: "#1976d2",
        };
      default:
        return {
          iconColor: "#dc3545",
          buttonBg: "#dc3545",
          buttonHover: "#c82333",
        };
    }
  };

  const getDefaultIcon = () => {
    switch (variant) {
      case "danger":
        return <Delete />;
      case "warning":
        return <Warning />;
      case "info":
        return <Block />;
      default:
        return <Delete />;
    }
  };

  const colors = getVariantColors();
  const defaultIcon = getDefaultIcon();

  return (
    <Dialog
      open={open}
      onClose={!isLoading ? onClose : undefined}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <DialogTitle sx={{ pb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: "50%",
              backgroundColor: `${colors.iconColor}20`,
              color: colors.iconColor,
            }}
          >
            {icon || defaultIcon}
          </Box>
          <Typography variant="h6" component="div" fontWeight="bold">
            {title}
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 0, pb: 3 }}>
        <Typography variant="body1" color="text.secondary" lineHeight={1.6}>
          {message}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0, gap: 2 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          disabled={isLoading}
          sx={{
            borderColor: "grey.300",
            color: "text.secondary",
            "&:hover": {
              borderColor: "grey.400",
              backgroundColor: "grey.50",
            },
            textTransform: "none",
            fontWeight: 500,
            px: 3,
          }}
        >
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={20} /> : null}
          sx={{
            backgroundColor: colors.buttonBg,
            "&:hover": {
              backgroundColor: colors.buttonHover,
            },
            "&:disabled": {
              backgroundColor: "grey.300",
            },
            textTransform: "none",
            fontWeight: 600,
            px: 3,
            minWidth: 120,
          }}
        >
          {isLoading ? "Processando..." : confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}