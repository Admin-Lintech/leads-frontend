import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "../../router/dashboardRoutes";
import styles from "./Banner.module.css";
import logo from "@/assets/imgs/logo.svg";
import ReportModal from "../common/ReportModal";
import { createComplaint, mapReportModalDataToComplaintData } from "../../api/complaintApi";

export default function Banner() {
  const navigate = useNavigate();
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

  const handleOpenReportModal = () => {
    setReportModalOpen(true);
  };

  const handleCloseReportModal = () => {
    setReportModalOpen(false);
  };

  const handleReportSubmit = async (reportData: any) => {
    console.log("Report submitted:", reportData);
    
    try {
      setIsSubmittingReport(true);

      // Para o teste, vamos usar um job_post_id fictício
      // Em um cenário real, isso viria do contexto ou seria passado como prop
      const testJobPostId = 1;

      // Mapear os dados do modal para o formato da API
      const complaintData = mapReportModalDataToComplaintData(reportData);
      
      console.log("Dados mapeados para API:", complaintData);

      // Enviar a denúncia para o backend
      const response = await createComplaint(testJobPostId, complaintData);
      
      console.log("Resposta da API:", response);
      
      // Fechar o modal após sucesso
      setReportModalOpen(false);
      
      // Aqui você pode adicionar uma notificação de sucesso
      alert("Denúncia enviada com sucesso!");
      
    } catch (error: any) {
      console.error("Erro ao enviar denúncia:", error);
      
      // Mostrar erro para o usuário
      alert(`Erro ao enviar denúncia: ${error.message}`);
    } finally {
      setIsSubmittingReport(false);
    }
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
        isSubmitting={isSubmittingReport}
      />
    </div>
  );
}
