import { Button, Card, Chip, styled, Typography } from "@mui/material";

export const ProjectCardContainer = styled(Card)(() => ({
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  padding: "24px",
  boxShadow: "none",
  "&:hover": {
    boxShadow: "0px 2px 8px rgba(0, 74, 173, 0.1)",
  },
}));

export const ProjectTitle = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "24px",
  color: "#001A3D",
  marginBottom: "4px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

export const ProjectLocation = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#00214E",
  marginBottom: "24px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

export const ProjectDescription = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#00214E",
  lineHeight: "1.5",
  letterSpacing: "-2%",
  marginBottom: "8px",
}));

export const ProjectDate = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "12px",
  color: "#00214E",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  marginBottom: "8px",
}));

export const SkillChip = styled(Chip)(() => ({
  backgroundColor: "#004AAD",
  color: "#E6EDF7",
  borderRadius: "8px",
  fontSize: "14px",
  fontWeight: 400,
  height: "28px",
  "& .MuiChip-label": {
    padding: "0 12px",
  },
}));

export const MoreDetailsButton = styled(Button)(() => ({
  color: "#004AAD",
  textDecoration: "underline",
  fontSize: "15px",
  fontWeight: 400,
  textTransform: "none",
  padding: "8px 12px",
  borderRadius: "12px",
  minWidth: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "transparent",
    textDecoration: "none",
  },
}));

export const ExpandButton = styled(Button)(() => ({
  color: "#004AAD",
  textDecoration: "underline",
  fontSize: "14px",
  fontWeight: 400,
  textTransform: "none",
  padding: 0,
  minWidth: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "transparent",
    textDecoration: "none",
  },
}));