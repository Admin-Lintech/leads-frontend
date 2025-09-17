import { Box, styled } from "@mui/material";

export const ConnectionsBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.dark,
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "3rem",
  height: "3rem",
  fontSize: "1.5rem",
  borderRadius: "8px",
  fontWeight: "bold",
  marginBottom: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    width: "2.5rem",
    height: "2.5rem",
    fontSize: "1.25rem",
  },
  [theme.breakpoints.down("sm")]: {
    width: "2rem",
    height: "2rem", 
    fontSize: "1rem",
    borderRadius: "6px",
  },
}));
