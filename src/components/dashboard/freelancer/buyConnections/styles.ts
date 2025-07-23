import type { CustomPalette } from "@/theme/palette";
import { Box, colors, styled, TextField } from "@mui/material";

export const PaymentMethodBox = styled(Box)<{ active: boolean }>(({ theme, active }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
  color: theme.palette.primary.main,
  border: "1px solid #ccc",
  padding: "0.6rem 0",
  borderRadius: "8px",
  cursor: "pointer",
  backgroundColor: active ? (theme.palette as CustomPalette).blue[200] : "#fff",
  borderColor: active ? theme.palette.primary.main : "#ccc",
}));

export const CardRegisterField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    color: theme.palette.primary.main,
    "& input": {
      color: theme.palette.primary.main,
    },
  },
}));
