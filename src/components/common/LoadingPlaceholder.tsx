import { Box, CircularProgress, Typography } from "@mui/material";

interface LoadingPlaceholderProps {
  message?: string;
  height?: number;
}

export default function LoadingPlaceholder({
  message = "Carregando...",
  height = 200
}: LoadingPlaceholderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: height,
        gap: 2,
      }}
    >
      <CircularProgress
        sx={{
          color: 'var(--layout-base-color)',
        }}
      />
      <Typography
        variant="body2"
        sx={{
          color: 'var(--layout-base-color-dark)',
        }}
      >
        {message}
      </Typography>
    </Box>
  );
}
