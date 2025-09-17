import { alpha, Button, styled } from "@mui/material";

export const UploadButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #001E47 100%)`,
  color: "#FCFDFF",
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "16px",
  fontWeight: 400,
  padding: "24px",
  minWidth: "200px",
  border: "1px solid #E6EDF7",
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, #001E47 100%)`,
  },
}));

export const ServiceTypeButton = styled(Button)<{ selected?: boolean }>(({ theme, selected }) => ({
  padding: "16px 32px",
  borderRadius: "12px",
  textTransform: "none",
  fontWeight: 400,
  fontSize: "20px",
  border: selected ? `1px solid ${theme.palette.primary.main}` : "1px solid #B0C7E6",
  backgroundColor: selected ? "#FCFDFF" : "#E6EDF7",
  color: selected ? theme.palette.primary.main : "#567BAD",
  "&:hover": {
    backgroundColor: selected ? "#FCFDFF" : alpha("#E6EDF7", 0.8),
  },
}));
