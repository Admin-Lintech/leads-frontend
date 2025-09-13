import { styled, TextField } from "@mui/material";

export const ProfileInput = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": { 
    borderRadius: "8px",
    fontSize: "0.875rem",
    height: "36px",
    minHeight: "36px",
    boxSizing: "border-box",
    overflow: "hidden",
    [theme.breakpoints.up("md")]: {
      fontSize: "0.9rem",
      height: "38px",
      minHeight: "38px",
    },
  },
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  borderRadius: "8px",
  color: theme.palette.primary.main,
  boxSizing: "border-box",
  "& input": {
    color: theme.palette.primary.main,
    fontSize: "0.875rem",
    padding: theme.spacing(0.5, 1),
    height: "auto",
    boxSizing: "border-box",
    overflow: "hidden",
    [theme.breakpoints.up("md")]: {
      fontSize: "0.9rem",
      padding: theme.spacing(0.75, 1.25),
    },
  },
  "& .MuiInputBase-input": {
    padding: theme.spacing(0.5, 1),
    height: "auto",
    boxSizing: "border-box",
    overflow: "hidden",
    [theme.breakpoints.up("md")]: {
      padding: theme.spacing(0.75, 1.25),
    },
  },
  "& .MuiInputAdornment-root": {
    height: "auto",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.divider,
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.primary.main,
  },
  "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.primary.main,
  },
}));
