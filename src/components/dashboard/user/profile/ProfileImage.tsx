import { Box, Avatar, Button, Stack } from "@mui/material";
import { PhotoCamera, Delete } from "@mui/icons-material";

export default function ProfileImage() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 3,
        mb: 4,
      }}
    >
      <Avatar
        sx={{
          width: 120,
          height: 120,
          mb: 2,
          bgcolor: "var(--layout-base-color-light)",
          color: "var(--layout-base-color)",
          fontSize: "3rem",
        }}
      >
        U
      </Avatar>

      <Stack direction="row" spacing={2} alignItems="center">
        <Button
          variant="contained"
          component="label"
          startIcon={<PhotoCamera />}
          sx={{
            bgcolor: "var(--layout-base-color)",
            color: "#fff",
            "&:hover": {
              bgcolor: "var(--layout-base-color-dark)",
            },
          }}
        >
          Escolher Foto
          <input type="file" hidden accept="image/*" name="fotoPerfil" id="fotoPerfil" />
        </Button>

        <Button
          variant="outlined"
          startIcon={<Delete />}
          sx={{
            borderColor: "#dc3545",
            color: "#dc3545",
            "&:hover": {
              borderColor: "#c82333",
              backgroundColor: "rgba(220, 53, 69, 0.04)",
            },
          }}
        >
          Remover foto
        </Button>
      </Stack>
    </Box>
  );
}
