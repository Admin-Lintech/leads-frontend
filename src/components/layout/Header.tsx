import React, { useState, useEffect } from "react";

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
        className={`header flex-center ${
          isScrolled ? "scrolled" : ""
        } ${scrollDirection ? "scrolledDown" : ""}`}
      >
        <img className="logo" src="../../assets/logo.png" alt="" />

        <div className="searchContainer">
          <div className="searchContainer-Icon flex-center">
            <i className="bi bi-search"></i>
          </div>
          <input type="search" placeholder="Qual serviço você procura?" />
        </div>

        <div className="menu">
          <div className="menuGuest flex-center">
            <div className="menuItem flex-center">
              <i className="bi bi-house-door-fill"></i>
              <p>Inicio</p>
            </div>
            <div className="menuItem flex-center">
              <i className="bi bi-credit-card-2-front-fill"></i>
              <p>Serviços</p>
            </div>
            <div className="menuItem flex-center">
              <i className="bi bi-question-circle-fill"></i>
              <p>Como funciona?</p>
            </div>
            <button className="buttonLogin">
              <i className="bi bi-box-arrow-in-right"></i>Login
            </button>
          </div>
        </div>
      </nav>

      <style>{`
        .header {
          width: 100%;
          height: 65px;
          border-radius: 0 0 10px 10px;
          background-color: #fff;
          filter: drop-shadow(0 4px 12px #004AAD33);
          transition: all 0.3s ease;
          position: relative;
          z-index: 10;
        }

        .logo {
          width: 70px;
        }

        .searchContainer {
          background-color: #d9e4f3;
          width: clamp(20px, 90%, 280px);
          height: 50%;
          margin: 0 30px;
          border-radius: 7px;
          border: 1px solid #b0c7e6;
          display: flex;
        }

        input {
          width: 100%;
          background-color: transparent;
          outline: none;
          border: none;
          color: var(--layout-base-color);
          font-size: 10px;
          padding: 0 10px 0 5px;
        }

        input::placeholder {
          color: var(--layout-base-color);
          font-weight: 900;
        }

        .searchContainer-Icon {
          width: 30px;
          height: 100%;
          color: var(--layout-base-color);
        }

        .menuItem {
          margin: 0 5px;
          cursor: pointer;
        }

        .menuItem p {
          font-size: 10px;
          margin-left: 5px;
          font-weight: 900;
          color: var(--layout-base-color);
        }

        .buttonLogin {
          background: var(--layout-gradient-primary);
          color: #fff !important;
          padding: 8px 20px;
          margin-left: 10px;
        }

        .buttonLogin i {
          color: #fff !important;
        }

        .header.scrolled {
          position: fixed;
          top: 0;
          left: 0;
        }

        .scrolledDown {
          transform: translateY(-80px) !important;
        }

        .flex-center {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </>
  );
};

export default Header;
