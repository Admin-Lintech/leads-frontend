import type { CustomPalette } from "@/theme/palette";
import {
  alpha,
  Autocomplete,
  Box,
  Chip,
  styled,
  TextField,
  Typography,
  Button,
  Paper,
} from "@mui/material";

export const StyledTextField = styled(TextField)(({ theme }) => ({
  backgroundColor: "#FCFDFF",
  borderRadius: "12px",

  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "1rem",
    padding: "4px 0",
  },
  "& .MuiOutlinedInput-input": {
    color: theme.palette.primary.main,
    padding: "16px 14px",
    "&::placeholder": {
      color: (theme.palette as CustomPalette).blue.placeholder,
      opacity: 1,
    },
  },
  "& .MuiInputBase-multiline": {
    padding: "16px 14px",
  },
}));

export const StyledSelect = styled(TextField)(({ theme }) => ({
  backgroundColor: "#FCFDFF",
  borderRadius: "12px",

  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "1rem",
  },
  "& .MuiOutlinedInput-input": {
    padding: "16px 14px",
  },
  "& .MuiSelect-select": {
    color: theme.palette.primary.main,
    padding: "16px 14px",
  },
}));

export const FieldLabel = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "1.25rem",
  color: "#002C68",
  marginBottom: "12px",
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.25rem",
  color: theme.palette.primary.main,
  marginBottom: "24px",
}));

export const PageTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 900,
  fontSize: "2.5rem",
  color: theme.palette.primary.main,
  textAlign: "left",
  marginBottom: "8px",
  boxSizing: "border-box",
  wordBreak: "break-word",
  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
    textAlign: "center",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
  },
}));

export const FileUploadBox = styled(Box)(({ theme }) => ({
  backgroundColor: "#E6EDF7",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  padding: "40px 24px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
  cursor: "pointer",
  transition: "all 0.3s ease",
  minHeight: "140px",
  "&:hover": {
    backgroundColor: alpha("#E6EDF7", 0.8),
  },
}));

export const SkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: "#FCFDFF",
  borderRadius: "8px",
  "& .MuiChip-deleteIcon": {
    color: "#FCFDFF",
  },
}));

export const StyledAutocomplete = styled(Autocomplete)(({ theme }) => ({
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  boxSizing: "border-box",
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "1rem",
    padding: "4px 14px",
    boxSizing: "border-box",
    overflow: "hidden",
    "& .MuiOutlinedInput-input": {
      color: theme.palette.primary.main,
      padding: "12px 0",
      boxSizing: "border-box",
      "&::placeholder": {
        color: (theme.palette as CustomPalette).blue.placeholder,
        opacity: 1,
      },
    },
  },
  "& .MuiAutocomplete-endAdornment": {
    right: "14px",
  },
  "& .MuiAutocomplete-clearIndicator": {
    color: theme.palette.primary.main,
  },
  "& .MuiAutocomplete-popupIndicator": {
    color: theme.palette.primary.main,
  },
}));

export const ServiceTypeButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "selected",
})<{ selected?: boolean }>(({ theme, selected }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "12px",
  padding: "24px",
  borderRadius: "12px",
  border: `2px solid ${selected ? theme.palette.primary.main : "#B0C7E6"}`,
  backgroundColor: selected ? alpha(theme.palette.primary.main, 0.1) : "#FCFDFF",
  color: selected ? theme.palette.primary.main : "#002C68",
  textTransform: "none",
  fontSize: "1rem",
  fontWeight: 500,
  minHeight: "120px",
  width: "100%",
  "&:hover": {
    backgroundColor: selected ? alpha(theme.palette.primary.main, 0.15) : alpha("#B0C7E6", 0.1),
    borderColor: theme.palette.primary.main,
  },
}));

export const UploadButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #001E47 100%)`,
  color: "#FCFDFF",
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "1rem",
  fontWeight: 400,
  padding: "12px 24px",
  border: "1px solid #E6EDF7",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, #001E47 100%)`,
  },
}));

export const SectionDescription = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "1.5rem",
  color: "#001A3D",
  marginBottom: "40px",
}));

export const ProjectContainer = styled(Paper)(() => ({
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "16px",
  padding: "20px",
  marginTop: "16px",
  marginBottom: "16px",
  width: "100%",
  overflow: "hidden",
}));

export const ProjectContainerWithoutBox = styled(Paper)(() => ({
  /* borderRadius: "16px", */
  // padding: "20px", // Reduzido de padding maior
  marginTop: "16px", // Reduzido
  marginBottom: "16px", // Reduzido
  width: "100%",
  overflow: "hidden", // Evita vazamentos
}));

// Componente estilizado para a seção superior
export const TopSection = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
}));

export const MiddleSection = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: "20px",
  alignItems: "flex-start",
  marginBottom: "20px",
  width: "100%",
  [theme.breakpoints.down("lg")]: {
    flexDirection: "column",
  },
}));

export const DescriptionSection = styled(Box)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  width: "100%",
  [theme.breakpoints.up("lg")]: {
    maxWidth: "calc(100% - 360px)",
  },
}));

export const BottomSection = styled(Box)(() => ({
  width: "100%",
  marginTop: "16px", // Reduzido
  paddingTop: "16px", // Adicionado para separar das seções acima
  borderTop: "1px solid #B0C7E6", // Divider cobrindo toda a largura
}));

export const ProjectTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.75rem", // 28px
  color: theme.palette.primary.main,
  marginBottom: "6px", // Reduzido
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  hyphens: "auto",
}));

export const ProjectDate = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "1rem",
  color: "#00214E",
  marginBottom: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

export const SectionLabel = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: "1.25rem",
  color: "#001A3D",
  marginBottom: "6px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

export const SectionContent = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "1rem",
  color: "#00214E",
  marginBottom: "20px",
  lineHeight: "1.5",
  letterSpacing: "-2%",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  hyphens: "auto",
}));

export const DetailsSkillChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: "#FCFDFF",
  borderRadius: "8px",
  fontSize: "0.875rem",
  fontWeight: 400,
  padding: "8px 16px",
  height: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "& .MuiChip-label": {
    padding: "0",
  },
}));

export const InfoSidebar = styled(Box)(({ theme }) => ({
  width: "100%",
  padding: "16px",
  backgroundColor: "#E6EDF7",
  border: "1px solid #B0C7E6",
  borderRadius: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  height: "fit-content",
  flexShrink: 0,
  flexGrow: 0,
  boxSizing: "border-box",
  [theme.breakpoints.up("sm")]: {
    padding: "20px",
    gap: "24px",
  },
  [theme.breakpoints.up("lg")]: {
    width: "320px",
  },
}));

export const InfoTitle = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 700,
  fontSize: "1.125rem",
  lineHeight: "21px",
  letterSpacing: "-0.02em",
  color: "#001E47",
  marginBottom: "16px",
}));

export const InfoRow = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  width: "100%",
  marginBottom: "12px",
  gap: "8px",
  minHeight: "20px",
}));

export const InfoLabel = styled(Typography)(({ theme }) => ({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "0.875rem",
  lineHeight: "16px",
  color: "#5A6C84",
  marginRight: "8px",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  flex: "1 1 auto",
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8125rem",
  },
}));

export const InfoValue = styled(Typography)(({ theme }) => ({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 500,
  fontSize: "0.875rem",
  lineHeight: "16px",
  textAlign: "right",
  color: "#001E47",
  wordBreak: "break-word",
  overflowWrap: "break-word",
  hyphens: "auto",
  maxWidth: "60%",
  flex: "0 1 auto",
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.8125rem",
    maxWidth: "55%",
  },
}));

export const ConnectButton = styled(Button)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  padding: "12px 20px",
  gap: "8px",
  width: "100%",
  height: "48px",
  background: "linear-gradient(90deg, #004AAD 0%, #001E47 100%)",
  borderRadius: "8px",
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 700,
  fontSize: "0.9375rem",
  lineHeight: "18px",
  textAlign: "center",
  color: "#FCFDFF",
  textTransform: "none",
  "&:hover": {
    background: "linear-gradient(90deg, #003D8F 0%, #001733 100%)",
  },
}));

export const QuestionText = styled(Typography)({
  fontFamily: "Roboto",
  fontStyle: "normal",
  fontWeight: 400,
  fontSize: "0.8125rem",
  lineHeight: "15px",
  textAlign: "center",
  color: "#5A6C84",
  cursor: "pointer",
  "&:hover": {
    textDecoration: "underline",
  },
});
