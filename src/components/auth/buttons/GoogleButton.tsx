import { Button } from "@mui/material";
import { FcGoogle } from "react-icons/fc";

export default function GoogleButton() {
  return (
    <Button
      variant="outlined"
      startIcon={<FcGoogle size={"1.5rem"} />}
      sx={{
        py: 1.2,
        px: 4,
        borderRadius: "12px",
        textTransform: "none",
        fontSize: "1.2rem",
        color: "primary.main",
        borderColor: "grey.300",
        backgroundColor: "white",
        fontWeight: "bold",
      }}
      fullWidth
    >
      Entrar com Google
    </Button>
  );
}
