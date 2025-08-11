import { Box, darken, FormLabel, styled, TextField } from "@mui/material";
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

export const AuthTabPanel = styled(Box)<{ active: boolean }>(({ theme, active }) => ({
  padding: theme.spacing(2),
  backgroundColor: active ? "#FCFDFF" : "#E6EDF7",
  borderRadius: "12px 12px 0 0",
  boxShadow: active ? `0px -2px 3px  rgba(0, 0, 0, 0.3)` : `inset 0px 0px 4px  rgba(0, 0, 0, 0.3)`,
  marginTop: theme.spacing(2),
  color: active ? theme.palette.primary.main : (theme.palette as CustomPalette).gray[600],
  fontWeight: active ? "bold" : "normal",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  top: "5px",
  
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(1.5),
  },
  
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
  },
}));

export const AuthFormContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.5),
  padding: "0.8rem 1.5rem",
  backgroundColor: "#FCFDFF",
  borderRadius: "0 0 12px 12px ",
  boxShadow: `0px 4px 4px rgba(0, 0, 0, 0.3)`,
  
  [theme.breakpoints.down("md")]: {
    padding: "1rem 1.5rem",
    gap: theme.spacing(1),
  },
  
  [theme.breakpoints.down("sm")]: {
    padding: "1rem",
    gap: theme.spacing(1),
  },
}));
