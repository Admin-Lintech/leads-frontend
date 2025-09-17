import { alpha, Box, Button, Chip, Paper, styled, Typography } from "@mui/material";

export const ProjectContainer = styled(Paper)(({ theme }) => ({
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  padding: "48px",
  marginBottom: "40px",
  display: "block",
  maxWidth: "100%",
  [theme.breakpoints.down("md")]: {
    padding: "32px",
    marginBottom: "24px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "20px",
    marginBottom: "16px",
    borderRadius: "8px",
  },
}));

export const ProjectTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "36px",
  color: theme.palette.primary.main,
  marginBottom: "8px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  hyphens: "auto",
  [theme.breakpoints.down("md")]: {
    fontSize: "28px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "24px",
    lineHeight: "1.2",
  },
}));

export const ProjectDate = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#00214E",
  marginBottom: "32px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  [theme.breakpoints.down("md")]: {
    fontSize: "18px",
    marginBottom: "24px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "16px",
    marginBottom: "16px",
  },
}));

export const SectionLabel = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "24px",
  color: "#001A3D",
  marginBottom: "8px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  [theme.breakpoints.down("md")]: {
    fontSize: "20px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "18px",
  },
}));

export const SectionContent = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#00214E",
  marginBottom: "32px",
  lineHeight: "1.5",
  letterSpacing: "-2%",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  hyphens: "auto",
  [theme.breakpoints.down("md")]: {
    fontSize: "18px",
    marginBottom: "24px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "16px",
    marginBottom: "16px",
    lineHeight: "1.4",
  },
}));

export const SkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: "#FCFDFF",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: 400,
  padding: "12px 24px",
  height: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "& .MuiChip-label": {
    padding: "0",
  },
}));

export const InfoSidebar = styled(Box)(({ theme }) => ({
  backgroundColor: "#E6EDF7",
  border: "2px solid #B0C7E6",
  borderRadius: "12px",
  padding: "32px 24px",
  flex: "1 1 50%",
  minWidth: 0,
  minHeight: "400px",
  maxHeight: "fit-content",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  alignItems: "stretch",
  gap: "24px",
  [theme.breakpoints.down("md")]: {
    padding: "24px 16px",
    minHeight: "300px",
    gap: "16px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "16px",
    minHeight: "auto",
    gap: "12px",
    borderRadius: "8px",
    marginTop: "16px",
  },
}));

export const InfoTitle = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "20px",
  color: "#001A3D",
  textAlign: "center",
  marginBottom: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

export const InfoRow = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "8px",
  alignSelf: "stretch",
  minHeight: "20px",
}));

export const InfoLabel = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#001A3D",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "left",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  flex: "1 1 auto",
}));

export const InfoValue = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#001A3D",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "right",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  hyphens: "auto",
  maxWidth: "60%",
  flex: "0 1 auto",
}));

export const AttachmentsLink = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "16px",
  color: theme.palette.primary.main,
  textAlign: "center",
  cursor: "pointer",
  textDecoration: "underline",
  "&:hover": {
    textDecoration: "none",
  },
}));

export const ConnectButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #001E47 100%)`,
  color: "#FCFDFF",
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "16px",
  fontWeight: 400,
  padding: "12px 20px",
  border: "1px solid #E6EDF7",
  width: "100%",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, #001E47 100%)`,
  },
}));

export const QuestionText = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "14px",
  color: "#001A3D",
  textAlign: "center",
}));

export const BottomDescription = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "20px",
  color: "#002C68",
  textAlign: "center",
  marginBottom: "40px",
  [theme.breakpoints.down("md")]: {
    fontSize: "18px",
    marginBottom: "32px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "16px",
    marginBottom: "24px",
    lineHeight: "1.4",
  },
}));

export const ActionButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "buttonVariant",
})<{ buttonVariant: "primary" | "secondary" | "edit" }>(({ theme, buttonVariant }) => ({
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "20px",
  fontWeight: 400,
  padding: "16px 32px",
  height: "56px",
  [theme.breakpoints.down("md")]: {
    fontSize: "18px",
    padding: "14px 24px",
    height: "48px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "16px",
    padding: "12px 16px",
    height: "44px",
    borderRadius: "8px",
    minWidth: "120px",
  },
  ...(buttonVariant === "primary"
    ? {
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #001E47 100%)`,
        color: "#FCFDFF",
        border: "1px solid #E6EDF7",
        "&:hover": {
          background: `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, #001E47 100%)`,
        },
      }
    : buttonVariant === "secondary"
    ? {
        backgroundColor: "transparent",
        color: theme.palette.primary.main,
        border: `1px solid ${theme.palette.primary.main}`,
        "&:hover": {
          backgroundColor: alpha(theme.palette.primary.main, 0.1),
        },
      }
    : {
        backgroundColor: "#FFF",
        color: theme.palette.primary.main,
        border: `1px solid ${theme.palette.primary.main}`,
        "&:hover": {
          backgroundColor: alpha(theme.palette.primary.main, 0.05),
        },
      }),
}));
