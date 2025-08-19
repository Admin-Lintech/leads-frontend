import { Box, Avatar, Button, Stack } from "@mui/material";
import { useAppSelector } from "@/stores";

export default function ProfileImage() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        p: 3,
        pb: 0,
        pl: 0,
      }}
    >
      <Avatar
        sx={{
          width: 90,
          height: 90,
          mb: 2,
          bgcolor: "primary.main",
          fontSize: "3rem",
          mr: "30px",
        }}
        src={user?.profileImage || ""}
      ></Avatar>

      <Stack direction="row" spacing={2} alignItems="center">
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
          }}
        >
          Escolher Foto
          <input type="file" hidden accept="image/*" name="fotoPerfil" id="fotoPerfil" />
        </Button>

        <Button
          variant="text"
          sx={{
            color: "primary.main",
            bgcolor: "transparent",
            textTransform: "none",
          }}
        >
          Remover foto
        </Button>
      </Stack>
    </Box>
  );
}
