import { Box, styled } from "@mui/material";

export const ConnectionsBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.dark,
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "2.5rem",
  height: "2.5rem",
  fontSize: "1.5rem",
  borderRadius: "5px",
  fontWeight: "bold",
  marginBottom: 3,
}));
