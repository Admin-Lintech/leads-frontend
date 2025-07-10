import React, { useState, useEffect } from "react";
import styles from "./Header.module.css"
import logo from "../../../assets/imgs/logo.svg";
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState(false);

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
        className={`${styles.header} flex-center ${
            isScrolled ? styles.scrolled : ""
        } ${scrollDirection ? styles.scrolledDown : ""}`}
        >
        <img className={`${styles.logo}`} src={logo} alt="" />

        <div className={`${styles.searchContainer}`}>
          <div className={`${styles.searchContainerIcon} flex-center`}>
            <i className="bi bi-search"></i>
          </div>
          <input type="search" placeholder="Qual serviço você procura?" />
        </div>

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
            <button className={`${styles.buttonLogin}`}>
              <i className="bi bi-box-arrow-in-right"></i>Login
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
