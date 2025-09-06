import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { DashboardRoutes } from "../../router/dashboardRoutes";
import styles from "./Banner.module.css";
/* import logo from "@/assets/imgs/logo.svg"; */
/* import logo from "@/assets/imgs/logos/logo-biozora-nobg.png"; */
import logo from "@/assets/imgs/logos/new-logo-nobg.png";
/* import banner1 from "@/assets/imgs/pages/home/banner/banner.png"; */
import banner1 from "@/assets/imgs/pages/home/banner/new-banner-1.jpeg";
import banner2 from "@/assets/imgs/pages/home/banner/banner2.jpg";
import banner3 from "@/assets/imgs/pages/home/banner/banner3.png";

export default function Banner() {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const bannerImages = [
    banner1,
    banner2,
    banner3
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % bannerImages.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [bannerImages.length]);

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

  return (
    <div className={styles.banner}>
      {bannerImages.map((image, index) => (
        <div
          key={index}
          className={`${styles.bannerImage} ${index === currentImageIndex ? styles.active : ''}`}
          style={{
            backgroundImage: `url(${image})`
          }}
        />
      ))}
      <div className={styles.bannerOverlay} />
      <div className={styles.bannerContent}>
        <div className={styles.bannerContainer}>
          <img src={logo} alt="logo" style={{ width: '150px', height: 'auto', marginBottom: '-3rem' }} />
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
