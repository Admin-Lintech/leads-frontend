import styles from "./Footer.module.css";
/* import logo from "../../../assets/imgs/logo.svg"; */
/* import logo from "@/assets/imgs/logos/logo-biozora-nobg.png"; */
import logo from "@/assets/imgs/logos/new-logo-nobg.png";
import { useAppSelector } from "@/stores";
import { Link } from "react-router-dom";
import { DashboardRoutes } from "@/router/dashboardRoutes";

export default function Footer() {
  const { freelancerTypes } = useAppSelector((state) => state.project);

  // Dividir os serviços em duas colunas
  const midIndex = Math.ceil(freelancerTypes.length / 2);
  const firstColumn = freelancerTypes.slice(0, midIndex);
  const secondColumn = freelancerTypes.slice(midIndex);

  return (
    <div className={styles.footer}>
      <div className={styles.footerBody}>
        <div className={styles.topContent}>
          <div className={`${styles.logoSection} ${styles.bloco}`}>
            <img
              src={logo} // Substitua pelo caminho do seu logo
              alt="Logo"
              className={styles.logo}
            />
            <p>
              Conectando você aos <strong style={{ color: "#fe8008" }}>melhores profissionais</strong> da sua região
            </p>
            <div className={styles.socials}>
              <a href="https://www.instagram.com/bizoranegocios?igsh=MjEzejJhaTg1a2tt" target="_blank">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://www.facebook.com/Bizoranegocios/?locale=pt_BR" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://www.youtube.com/@BizoraNeg%C3%B3ciosEmpresariais" target="_blank">
                <i className="bi bi-youtube"></i>
              </a>
              <a href="https://wa.me/5543991471175" target="_blank">
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>

          <div className={`${styles.linksSection} ${styles.bloco}`}>
            <div>
              <h4>
                <i className="bi bi-person-check-fill"></i>Para você
              </h4>
              <ul>
                <li>Como funciona?</li>
                <li>Conexões</li>
                <li>Publique seu projeto</li>
                <li>Quem somos?</li>
                <li>suporte@bizora.com.br</li>
              </ul>
            </div>
          </div>
          <div className={`${styles.linksSection} ${styles.bloco}`}>
            <div>
              <h4>
                <i className="bi bi-postcard-fill"></i>Serviços
              </h4>
              <ul>
                {firstColumn.map((service, index) => (
                  <li key={index}>{service.name}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className={`${styles.linksSection} ${styles.bloco}`}>
            <div>
              <h4 style={{ color: "transparent" }}>*</h4>
              <ul>
                {secondColumn.map((service, index) => (
                  <li key={index}>{service.name}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`${styles.linksSection} ${styles.bloco}`}>
            <div>
              <h4 style={{ color: "transparent" }}>a</h4>
              <ul>
                <li>Manutenção</li>
                <li>Negócios e Administrativo</li>
                <li>Reformas e Reparos</li>
                <li>Serviços Gerais</li>
                <li>Todos os serviços</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.rodape} flex-center`}>
        <Link to={DashboardRoutes.TERMS_OF_SERVICE} style={{ textDecoration: 'none' }}>
          <p style={{ cursor: 'pointer', transition: 'color 0.3s', margin: '0 5px', fontSize: '13px', color: '#001A3D' }}>
            Termos de Uso
          </p>
        </Link>
        <p>|</p>
        <Link to={DashboardRoutes.PRIVACY_POLICY} style={{ textDecoration: 'none' }}>
          <p style={{ cursor: 'pointer', transition: 'color 0.3s', margin: '0 5px', fontSize: '13px', color: '#001A3D' }}>
            Política de Privacidade
          </p>
        </Link>
        <p>|</p>
        <p>Cookies</p>
      </div>
    </div>
  );
}
