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
import { Save, Delete, Undo } from "@mui/icons-material";
import { useState } from "react";

export default function ActionButtons() {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleSave = () => {
    console.log("Saving changes...");
    // Implement save logic here
  };

  const handleDiscard = () => {
    console.log("Discarding changes...");
    // Implement discard logic here
  };

  const handleDeleteAccount = () => {
    console.log("Deleting account...");
    setDeleteDialogOpen(false);
    // Implement delete account logic here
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
              sx={{
                bgcolor: "primary.main",
                color: "#fff",
                "&:hover": {
                  bgcolor: "primary.dark",
                },
                textTransform: "none",
                borderRadius: "8px",
              }}
            >
              Salvar alterações
            </Button>
            <Button
              variant="text"
              onClick={handleDiscard}
              sx={{
                color: "primary.main",
                textDecoration: "underline",
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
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
              color: "secondary.main",
              "&:hover": {
                bgcolor: "secondary.main",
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
            Delete Account
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to delete your account? This action cannot be undone. All your
            data will be permanently removed.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            sx={{ color: "var(--layout-base-color)" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteAccount}
            variant="contained"
            sx={{
              bgcolor: "#dc3545",
              "&:hover": {
                bgcolor: "#c82333",
              },
            }}
          >
            Delete Account
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
