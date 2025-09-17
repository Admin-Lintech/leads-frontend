import type { CustomPalette } from "@/theme/palette";
import { Button, styled } from "@mui/material";

export const ConnectionChartButton = styled(Button)<{ active: boolean }>(({ theme, active }) => ({
  borderRadius: "8px",
  textTransform: "none",
  padding: "0.2rem 1.5rem",
  backgroundColor: active ? (theme.palette as CustomPalette).secondary.darkActive : "transparent",
  color: active ? "#fff" : theme.palette.primary.main,
}));
