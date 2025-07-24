import type { CustomPalette } from "@/theme/palette";
import { alpha, Autocomplete, Box, Chip, styled, TextField, Typography, Button } from "@mui/material";

export const StyledTextField = styled(TextField)(({ theme }) => ({
  backgroundColor: "#FCFDFF",
  borderRadius: "12px",
  
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "16px",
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
    fontSize: "16px",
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
  fontSize: "20px",
  color: "#002C68",
  marginBottom: "12px",
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "24px",
  color: theme.palette.primary.main,
  marginBottom: "24px",
}));

export const PageTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 900,
  fontSize: "42px",
  color: theme.palette.primary.main,
  textAlign: "left",
  marginBottom: "8px",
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
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FCFDFF",
    borderColor: "#B0C7E6",
    fontSize: "16px",
    padding: "4px 14px",
    "& .MuiOutlinedInput-input": {
      color: theme.palette.primary.main,
      padding: "12px 0",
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
  shouldForwardProp: (prop) => prop !== 'selected',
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
  fontSize: "16px",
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
  fontSize: "16px",
  fontWeight: 400,
  padding: "12px 24px",
  border: "1px solid #E6EDF7",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, #001E47 100%)`,
  },
}));