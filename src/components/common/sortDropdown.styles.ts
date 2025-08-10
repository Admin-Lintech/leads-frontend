import { Button, Menu, MenuItem, styled, Typography } from "@mui/material";

// Styled Components baseados no design do Figma
export const SortLabel = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#004AAD",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

export const SortButton = styled(Button)(() => ({
  backgroundColor: "#004AAD",
  color: "#E6EDF7",
  borderRadius: "100px",
  fontSize: "16px",
  fontWeight: 400,
  textTransform: "none",
  padding: "8px 16px",
  minHeight: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "#003D8F",
  },
  "& .MuiButton-endIcon": {
    marginLeft: "8px",
    "& svg": {
      fontSize: "12px",
    },
  },
}));

export const StyledMenu = styled(Menu)(() => ({
  "& .MuiPaper-root": {
    backgroundColor: "#FCFDFF",
    border: "1px solid #B0C7E6",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0, 74, 173, 0.15)",
    marginTop: "4px",
  },
}));

export const StyledMenuItem = styled(MenuItem)(() => ({
  fontSize: "16px",
  fontWeight: 400,
  color: "#004AAD",
  padding: "12px 16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "#E6EDF7",
  },
  "&.Mui-selected": {
    backgroundColor: "#E6EDF7",
    fontWeight: 600,
  },
}));