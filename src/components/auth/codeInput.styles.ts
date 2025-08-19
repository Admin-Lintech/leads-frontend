import { Box, TextField, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

export const CodeInputContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  justifyContent: "center",
  alignItems: "center",
}));

export const CodeDigitInput = styled(TextField)(({ theme }) => ({
  "& .MuiInputBase-input": {
    width: "50px",
    height: "50px",
    textAlign: "center",
    fontSize: "1.5rem",
    fontWeight: "bold",
    padding: 0,
    border: `2px solid ${theme.palette.primary.main}`,
    borderRadius: "8px",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      border: "none",
    },
  },
}));