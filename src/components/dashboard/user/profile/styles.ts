import { styled, TextField } from "@mui/material";

export const ProfileInput = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root ": { borderRadius: "8px" },
  // "& .MuiOutlinedInput-root:hover fieldset, \
  //               & .MuiOutlinedInput-root.Mui-focused fieldset, \
  //               & .MuiOutlinedInput-root.Mui-error fieldset": {
  //   borderColor: theme.palette.primary.main,
  // },
  // "& .MuiOutlinedInput-input, \
  //               & .MuiFormHelperText-root": {
  //   color: theme.palette.primary.main,
  // },
  width: "100%",
  borderRadius: "8px",
  color: theme.palette.primary.main,
  "& input": {
    color: theme.palette.primary.main,
  },
}));
