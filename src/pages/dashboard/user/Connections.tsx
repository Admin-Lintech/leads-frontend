import { useNavigate } from "react-router-dom";
import Projects from "../../../components/dashboard/user/connections/Projects";
import DashboardLayout from "@/layouts/DashboardLayout";
import { Button } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

export default function Connections() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <DashboardLayout>
      <Button
        variant="text"
        startIcon={<ArrowBack />}
        onClick={handleGoBack}
        sx={{
          color: (theme) => theme.palette.primary.main,
          textTransform: "none",
          fontSize: "16px",
          padding: 0,
          "&:hover": {
            backgroundColor: "transparent",
            textDecoration: "underline",
          },
        }}
      >
        Voltar para dashboard
      </Button>
      <h2 className="layoutTitle">Conexões</h2>
      <p className="layoutDesc">Acompanhe o status dos projetos que você publicou</p>
      <Projects></Projects>
    </DashboardLayout>
  );
}
