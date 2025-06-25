import { darken, FormLabel, styled, TextField } from "@mui/material";
import type { CustomPalette } from "../../theme/palette";

export const AuthTextField = styled(TextField)(({ theme }) => ({
  backgroundColor: "#FCFDFF",
  borderRadius: "12px",

  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
  },
  "& .MuiOutlinedInput-input": {
    color: theme.palette.primary.main,

    "&::placeholder": {
      color: (theme.palette as CustomPalette).blue.placeholder,
      opacity: 1,
    },
  },
}));

export const AuthLabel = styled(FormLabel)(({ theme }) => ({
  display: "block",
  marginBottom: "0.5rem",
  color: darken(theme.palette.primary.main, 0.4),
  fontWeight: "bold",
}));
