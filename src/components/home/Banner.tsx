import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "../../router/dashboardRoutes";
import styles from "./Banner.module.css";
import logo from "@/assets/imgs/logo.svg";

export default function Banner() {
  const navigate = useNavigate();

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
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
            <button onClick={() => navigate(DashboardRoutes.PUBLISHED_PROJECTS)}>
              Encontrar serviços
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
