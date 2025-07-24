import styles from "./Footer.module.css";
import logo from "../../../assets/imgs/logo.svg";

export default function Footer() {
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
              Conectando você aos <strong>melhores profissionais</strong> da sua região
            </p>
            <div className={styles.socials}>
              <a href="#">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#">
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
                <li>Suporte</li>
              </ul>
            </div>
          </div>
          <div className={`${styles.linksSection} ${styles.bloco}`}>
            <div>
              <h4>
                <i className="bi bi-postcard-fill"></i>Serviços
              </h4>
              <ul>
                <li>Aparelhos Eletrônicos</li>
                <li>Artes e Entretenimento</li>
                <li>Beleza e Bem-estar</li>
                <li>Design e Tecnologia</li>
                <li>Eletrodomésticos</li>
              </ul>
            </div>
          </div>
          <div className={`${styles.linksSection} ${styles.bloco}`}>
            <div>
              <h4 style={{ color: "transparent" }}>*</h4>
              <ul>
                <li>Gestão e Monitoramento</li>
                <li>Informática e Telefonia</li>
                <li>Educação e Acadêmicos</li>
                <li>Esportes e Lazer</li>
                <li>Jurídico</li>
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
        <p>Termos de Uso</p>
        <p>|</p>
        <p>Política de Privacidade</p>
        <p>|</p>
        <p>Cookies</p>
      </div>
    </div>
  );
}
