import type { CustomPalette } from "@/theme/palette";
import {
  Box,
  Button,
  Dialog,
  FormControlLabel,
  IconButton,
  styled,
  TextField,
  Typography,
} from "@mui/material";

export const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    backgroundColor: "#FCFDFF",
    borderRadius: "24px",
    padding: theme.breakpoints.down("sm") ? "20px" : "40px",
    margin: theme.breakpoints.down("sm") ? "32px 15px" : "32px",
    overflowY: "auto",
    width: "800px",
    maxWidth: "95vw",
    maxHeight: "90vh",
    boxShadow: "4px 4px 12px 0px rgba(0, 0, 0, 0.2)",
    border: "1px solid #B0C7E6",
  },
}));

export const HeaderFrame = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
  marginBottom: "24px",
}));

export const ReportIcon = styled(Box)(() => ({
  width: "48px",
  height: "48px",
  backgroundColor: "#FFFFFF",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& .MuiSvgIcon-root": {
    fontSize: "32px",
    color: "#B3261E",
  },
}));

export const Title = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 700,
  fontSize: "28px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "left",
  color: "#004AAD",
}));

export const Description = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "18px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
  marginBottom: "24px",
}));

export const OptionsContainer = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "12px",
  marginBottom: "24px",
}));

export const RadioOption = styled(FormControlLabel)(() => ({
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "80px",
  padding: "8px 16px",
  margin: 0,
  display: "flex",
  alignItems: "center",
  gap: "8px",
  width: "fit-content",
  "& .MuiFormControlLabel-label": {
    fontFamily: "Roboto",
    fontWeight: 400,
    fontSize: "14px",
    lineHeight: "1.171875em",
    letterSpacing: "-2%",
    color: "#004AAD",
    paddingLeft: 0,
  },
  "& .MuiRadio-root": {
    padding: 0,
    color: "#004AAD",
    "&.Mui-checked": {
      color: "#004AAD",
    },
  },
}));

export const SectionDivider = styled(Box)(() => ({
  width: "100%",
  height: "1px",
  backgroundColor: "#B0C7E6",
  marginBottom: "24px",
}));

export const DetailsSection = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "stretch",
  gap: "16px",
  marginBottom: "24px",
}));

export const SectionLabel = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "18px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "left",
  color: "#001A3D",
}));

export const SectionSubtext = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "left",
  color: "#001A3D",
}));

export const DetailsContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "stretch",
  alignSelf: "stretch",
  gap: "24px",
}));

export const DetailsInputContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: "12px",
  flex: 1,
}));

export const InputLabel = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#002C68",
}));

export const StyledTextField = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#FCFDFF",
    borderRadius: "12px",
    border: "1px solid #B0C7E6",
    "& fieldset": {
      border: "none",
    },
    "&:hover fieldset": {
      border: "none",
    },
    "&.Mui-focused fieldset": {
      border: "none",
    },
  },
  "& .MuiOutlinedInput-input": {
    padding: "12px 16px",
    fontFamily: "Roboto",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "1.171875em",
    letterSpacing: "-2%",
    color: "#567BAD",
    "&::placeholder": {
      color: "#567BAD",
      opacity: 1,
    },
  },
}));

export const UploadContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  flex: 1,
}));

export const UploadBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "12px",
  padding: "20px 16px",
  backgroundColor: "#E6EDF7",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "#DDE7F2",
  },
}));

export const UploadButton = styled(Button)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "8px",
  padding: "12px 24px",
  background: "linear-gradient(135deg, #004AAD 0%, #001E47 100%)",
  border: "1px solid #E6EDF7",
  borderRadius: "12px",
  color: "#FCFDFF",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  "&:hover": {
    background: "linear-gradient(135deg, #003D8F 0%, #001733 100%)",
  },
  "&:disabled": {
    color: "#96979bff",
  },
}));

export const UploadHelper = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#004AAD",
}));

export const ActionsContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  alignSelf: "stretch",
  gap: "24px",
}));

export const CancelButton = styled(Button)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  padding: "16px 32px",
  height: "56px",
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  color: "#004AAD",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  "&:hover": {
    backgroundColor: "#F5F8FC",
  },
}));

export const ConfirmButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "isSubmitting",
})<{ isSubmitting?: boolean }>(({ isSubmitting = false }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  padding: "16px 32px",
  height: "56px",
  background: isSubmitting
    ? "linear-gradient(135deg, #9E9E9E 0%, #757575 100%)"
    : "linear-gradient(135deg, #004AAD 0%, #001E47 100%)",
  border: "1px solid #E6EDF7",
  borderRadius: "12px",
  color: "#FCFDFF",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  opacity: isSubmitting ? 0.7 : 1,
  pointerEvents: isSubmitting ? "none" : "auto",
  cursor: isSubmitting ? "not-allowed" : "pointer",
  transition: "all 0.3s ease",
  "&:hover": {
    background: isSubmitting
      ? "linear-gradient(135deg, #9E9E9E 0%, #757575 100%)"
      : "linear-gradient(135deg, #003D8F 0%, #001733 100%)",
  },
  "&:disabled": {
    background: "linear-gradient(135deg, #9E9E9E 0%, #757575 100%)",
    color: "#FCFDFF",
    opacity: 0.7,
    pointerEvents: "none",
  },
}));

export const ReviewContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignSelf: "stretch",
  gap: "24px",
  marginBottom: "24px",
}));

export const ReviewItem = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
}));

export const ConfirmationMessage = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#004AAD",
  marginBottom: "24px",
}));

export const BackButton = styled(Button)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
  padding: "16px 32px",
  height: "56px",
  backgroundColor: "#FCFDFF",
  border: "1px solid #B0C7E6",
  borderRadius: "12px",
  color: "#004AAD",
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "20px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textTransform: "none",
  "&:hover": {
    backgroundColor: "#F5F8FC",
  },
}));

export const SuccessContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "24px",
  padding: "40px",
  textAlign: "center",
}));

export const SuccessIcon = styled(Box)(({ theme }) => ({
  width: "120px",
  height: "120px",
  backgroundColor: "#E8F5E8",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",
  "& .MuiSvgIcon-root": {
    fontSize: "64px",
    color: (theme.palette as CustomPalette).primary.green,
  },
}));

export const SuccessTitle = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 700,
  fontSize: "28px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#004AAD",
  marginBottom: "16px",
}));

export const SuccessMessage = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "18px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
  marginBottom: "12px",
}));

export const HelpLink = styled(Typography)(() => ({
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  textAlign: "center",
  color: "#001A3D",
  "& a": {
    color: "#004AAD",
    textDecoration: "underline",
    cursor: "pointer",
    "&:hover": {
      textDecoration: "none",
    },
  },
}));

export const CloseIconButton = styled(IconButton)(() => ({
  position: "absolute",
  top: "20px",
  right: "20px",
  backgroundColor: "#FFFFFF",
  color: "#B3261E",
  width: "36px",
  height: "36px",
  "&:hover": {
    backgroundColor: "#F5F5F5",
  },
}));
