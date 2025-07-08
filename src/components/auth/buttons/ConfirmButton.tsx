import { Button } from "@mui/material";
import { RxEnter } from "react-icons/rx";
import type { CustomPalette } from "../../../theme/palette";

export default function ConfirmButton({ isDisabled, text }: { isDisabled: boolean; text: string }) {
  return (
    <Button
      type="submit"
      fullWidth
      variant="contained"
      disabled={isDisabled}
      sx={{
        py: 1.5,
        textTransform: "none",
        fontSize: "1rem",
        borderRadius: "8px",
        backgroundImage: (theme) =>
          `linear-gradient(70deg, ${theme.palette.primary.main} 0%,  ${
            (theme.palette as CustomPalette).primary.superDark
          } 100%)`,
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",

        "&:disabled": {
          backgroundColor: (theme) => (theme.palette as CustomPalette).gray[600],
          backgroundImage: "none",
          color: "#fff",
        },
      }}
    >
      <RxEnter size={25} />
      {text}
    </Button>
  );
}
