import styles from "./Footer.module.css";
/* import logo from "../../../assets/imgs/logo.svg"; */
/* import logo from "@/assets/imgs/logos/logo.svg"; */
import logo from "@/assets/imgs/logos/logo.svg";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { useAppSelector } from "@/stores";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import CookieModal from "../../common/CookieModal";

export default function Footer() {
  const { freelancerTypes } = useAppSelector((state) => state.project);
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const maxTypes = isMobile ? 4 : 8;
  const typesToShow = freelancerTypes.slice(0, maxTypes);
  const firstColumn = typesToShow.slice(0, Math.ceil(typesToShow.length / 2));
  const secondColumn = typesToShow.slice(Math.ceil(typesToShow.length / 2));

  return (
    <div className={styles.footer}>
      <div className={styles.footerBody}>
        <div className={styles.topContent}>
          <div className={`${styles.logoSection} ${styles.bloco}`}>
            <img src={logo} alt="Logo" className={styles.logo} />
            <p>
              Conectando você aos{" "}
              <strong className={styles.highlight}>melhores profissionais</strong> da sua região
            </p>
            <div className={styles.socials}>
              <a
                href="https://www.instagram.com/leadnegocios?igsh=MjEzejJhaTg1a2tt"
                target="_blank"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://www.facebook.com/Leadnegocios/?locale=pt_BR"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://www.youtube.com/@LeadNeg%C3%B3ciosEmpresariais" target="_blank">
                <i className="bi bi-youtube"></i>
              </a>
              <a href="https://wa.me/5543991471175" target="_blank">
                <i className="bi bi-whatsapp"></i>
              </a>
              <a href="https://www.tiktok.com/@user394283106981?lang=pt-BR" target="_blank">
                <i className="bi bi-tiktok"></i>
              </a>
            </div>
          </div>

          <div
            className={`${styles.linksContainer} ${isMobile ? styles.mobileLinksContainer : ""}`}
          >
            <div className={`${styles.linksSection} ${styles.bloco}`}>
              <div>
                <h4>
                  <i className="bi bi-person-check-fill"></i>Para você
                </h4>
                <ul>
                  <li>
                    <a
                      href={DashboardRoutes.HOW_IT_WORKS}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      Como funciona?
                    </a>
                  </li>
                  <li
                    className={styles.clickableLi}
                    onClick={() => navigate(DashboardRoutes.CONNECTIONS)}
                    style={{ cursor: "pointer" }}
                  >
                    Conexões
                  </li>
                  <li
                    onClick={() => navigate(DashboardRoutes.CREATE_PROJECT)}
                    style={{ cursor: "pointer" }}
                  >
                    Publique seu projeto
                  </li>
                  <li
                    className={styles.clickableLi}
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById("about");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    <a href="#about" className={styles.linkStyle}>
                      Quem somos?
                    </a>
                  </li>
                  <li className={styles.clickableLi}>
                    <a
                      href="mailto:suporte@lead.com.br"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.linkStyle}
                    >
                      suporte@lead.com.br
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className={`${styles.linksSection} ${styles.bloco}`}>
              <div className={styles.servicesContainer}>
                <h4>
                  <i className="bi bi-postcard-fill"></i>Serviços
                </h4>
                <div className={styles.servicesColumns}>
                  <ul>
                    {firstColumn.map((service, index) => (
                      <a
                        href={`${DashboardRoutes.PUBLISHED_PROJECTS}?categories=${service.id}`}
                        className={styles.linkStyle}
                        key={index}
                      >
                        <li>{service.name}</li>
                      </a>
                    ))}
                  </ul>
                  {secondColumn.length > 0 && (
                    <ul className={styles.secondColumn}>
                      {secondColumn.map((service, index) => (
                        <a
                          href={`${DashboardRoutes.PUBLISHED_PROJECTS}?categories=${service.id}`}
                          className={styles.linkStyle}
                          key={index + firstColumn.length}
                        >
                          <li>{service.name}</li>
                        </a>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.rodape} flex-center`}>
        <Link to={DashboardRoutes.TERMS_OF_SERVICE} style={{ textDecoration: "none" }}>
          <p
            style={{
              cursor: "pointer",
              transition: "color 0.3s",
              margin: "0 5px",
              fontSize: "13px",
              color: "#001A3D",
            }}
          >
            Termos de Uso
          </p>
        </Link>
        <p>|</p>
        <Link to={DashboardRoutes.PRIVACY_POLICY} style={{ textDecoration: "none" }}>
          <p
            style={{
              cursor: "pointer",
              transition: "color 0.3s",
              margin: "0 5px",
              fontSize: "13px",
              color: "#001A3D",
            }}
          >
            Política de Privacidade
          </p>
        </Link>
        <p>|</p>
        <span
          onClick={() => setIsModalOpen(true)}
          style={{
            cursor: "pointer",
            transition: "color 0.3s",
            margin: "0 5px",
            fontSize: "13px",
            color: "#001A3D",
          }}
        >
          Cookies
        </span>
      </div>

      <CookieModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
