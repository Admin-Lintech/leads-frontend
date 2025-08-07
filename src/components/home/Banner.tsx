import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "../../router/dashboardRoutes";
import styles from "./Banner.module.css";
import logo from "@/assets/imgs/logo.svg";
import ReportModal from "../common/ReportModal";

export default function Banner() {
  const navigate = useNavigate();
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

  const handleOpenReportModal = () => {
    setReportModalOpen(true);
  };

  const handleCloseReportModal = () => {
    setReportModalOpen(false);
  };

  const handleReportSubmit = (reportData: any) => {
    console.log("Report submitted:", reportData);
    // Aqui você implementaria o envio da denúncia para o backend
  };

  return (
    <div className={styles.banner}>
      <div className={styles.bannerContent}>
        <div className={styles.bannerContainer}>
          <img src={logo} alt="logo" />
          <h1 className={styles.title}>
            Conectando você aos <span>melhores profissionais</span> da sua região
          </h1>
          <p className={styles.subTitle}>
            <strong>Soluções rápidas e confiáveis para sua empresa ou residência.</strong>
          </p>
          <p className={styles.description}>
            Encontre prestadores de serviço qualificados, com avaliações verificadas e prontos para
            atender com excelência.
          </p>
          <p className={styles.slogan}>
            Otimize seu tempo | Garanta qualidade | Contrate com segurança
          </p>
          <div className={styles.actions}>
            <button onClick={handleCreateProject}>Publicar projeto</button>
            <button>Encontrar serviços</button>
            <button onClick={handleOpenReportModal} style={{ backgroundColor: "#dc3545", color: "white", marginLeft: "10px" }}>
              Testar Modal Denúncia
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Denúncia */}
      <ReportModal
        open={reportModalOpen}
        onClose={handleCloseReportModal}
        onSubmit={handleReportSubmit}
      />
    </div>
  );
}
