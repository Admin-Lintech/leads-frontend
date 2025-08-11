import { useNavigate } from "react-router-dom";
import Projects from "../../../components/dashboard/user/connections/Projects";
import DashboardLayout from "@/layouts/DashboardLayout";
import { Button, Box, Typography } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

export default function Connections() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px 16px",
        }}
      >
        <Button
          variant="text"
          startIcon={<ArrowBack />}
          onClick={handleGoBack}
          sx={{
            color: (theme) => theme.palette.primary.main,
            textTransform: "none",
            fontSize: "16px",
            padding: 0,
            mb: 2,
            "&:hover": {
              backgroundColor: "transparent",
              textDecoration: "underline",
            },
          }}
        >
          Voltar para dashboard
        </Button>
        
        <Typography
          variant="h4"
          sx={{
            color: "#004AAD",
            fontSize: "24px",
            fontWeight: 800,
            mb: 1,
          }}
        >
          Conexões
        </Typography>
        
        <Typography
          variant="body1"
          sx={{
            color: "#001A3D",
            fontSize: "17px",
            fontWeight: 100,
          }}
        >
          Acompanhe o status dos projetos que você publicou
        </Typography>
      </Box>
      
      <Projects />
    </DashboardLayout>
  );
}
