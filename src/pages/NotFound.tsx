import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import { Home } from "@mui/icons-material";
import { Link } from "react-router-dom";
import type { CustomPalette } from "@/theme/palette";

export default function NotFound() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        bgcolor: "background.default",
        p: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 500,
          width: "100%",
          textAlign: "center",
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: "6rem",
              fontWeight: 800,
              color: (theme) => theme.palette.primary.main,
              mb: 2,
            }}
          >
            404
          </Typography>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              color: (theme) => theme.palette.primary.main,
              fontWeight: 600,
              mb: 2,
            }}
          >
            Página não encontrada
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: (theme) => (theme.palette as CustomPalette).primary.superDark,
              mb: 4,
            }}
          >
            A página que você está procurando não existe ou foi movida.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<Home />}
            component={Link}
            to="/"
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1.5,
            }}
          >
            Voltar ao Início
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
