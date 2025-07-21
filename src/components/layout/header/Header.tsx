import React, { useState, useEffect } from "react";
import styles from "./Header.module.css";
import logo from "../../../assets/imgs/logo.svg";
import { useNavigate } from "react-router-dom";
import { AuthRoutes } from "../../../router/authRoutes";
const Header = ({ isLoggedIn }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      setIsScrolled(currentY > 500);

      if (currentY > 500) {
        setScrollDirection(currentY > lastScrollY);
        lastScrollY = currentY;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={`${styles.header} flex-center ${isScrolled ? styles.scrolled : ""} ${
          scrollDirection ? styles.scrolledDown : ""
        }`}
      >
        <img className={`${styles.logo}`} src={logo} alt="" />

        <div className={`${styles.searchContainer}`}>
          <div className={`${styles.searchContainerIcon} flex-center`}>
            <i className="bi bi-search"></i>
          </div>
          <input type="search" placeholder="Qual serviço você procura?" />
        </div>

        {!isLoggedIn && (
          <div className={`${styles.menu}`}>
            <div className={`${styles.menuGuest} flex-center`}>
              <div className={`${styles.menuItem} flex-center`}>
                <i className="bi bi-house-door-fill"></i>
                <p>Inicio</p>
              </div>
              <div className={`${styles.menuItem} flex-center`}>
                <i className="bi bi-credit-card-2-front-fill"></i>
                <p>Serviços</p>
              </div>
              <div className={`${styles.menuItem} flex-center`}>
                <i className="bi bi-question-circle-fill"></i>
                <p>Como funciona?</p>
              </div>
              <button
                className={`${styles.buttonLogin}`}
                onClick={() => navigate(AuthRoutes.LOGIN)}
              >
                <i className="bi bi-box-arrow-in-right"> </i>Login
              </button>
            </div>
          </div>
        )}

        {isLoggedIn && (
          <div className={`${styles.menu}`}>
            <div className={`${styles.menuGuest} flex-center`}>
              <div className={`${styles.menuItem} flex-center`}>
                <i className="bi bi-person-lines-fill"></i>
                <p>Conexões</p>
              </div>
              <div className={`${styles.menuItem} flex-center`}>
                <i className="bi bi-person-video2"></i>
                <p>Projetos</p>
              </div>
              <div className={styles.LogadoIcones}>
                <i className="bi bi-bell-fill"></i>
                <i className="bi bi-exclamation-octagon-fill"></i>
              </div>

              <button className={`${styles.buttonLogado}`}>
                <i className="bi bi-person-fill-check"></i>
              </button>
            </div>
          </div>
        )}
      </nav>

      {isLoggedIn && (
        <section className={styles.navLogin}>
          <button className={`${styles.btnAreas} ${styles.btnAreasSelected}`}>
            <i className="bi bi-person-fill-dash"></i>
            Meu perfil
          </button>

          <button className={styles.btnAreas}>
            <i className="bi bi-person-video2"></i>
            Meus projetos
          </button>

          <button className={styles.btnAreas}>
            <i className="bi bi-credit-card-fill"></i>
            Gerecniar conexões
          </button>

          <button className={styles.btnAreas}>
            <i className="bi bi-exclamation-octagon-fill"></i>
            Minhas denúncias
          </button>
        </section>
      )}
    </>
  );
};

export default Header;
