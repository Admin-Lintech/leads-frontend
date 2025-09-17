import dashboardRoutes, { DashboardRoutes } from "@/router/dashboardRoutes";
import styles from "./CallToAction.module.css";
import { AuthRoutes } from "@/router/authRoutes";
import { use } from "react";
import { useAppSelector } from "@/stores";

const CallToAction = () => {
  const auth = useAppSelector((state) => state.auth);

  const linkToRedirect = auth.isAuthenticated
    ? DashboardRoutes.PUBLISHED_PROJECTS
    : AuthRoutes.LOGIN;
  const ctas = [
    {
      icon: "bi-person-raised-hand",
      text: "Publique seu pedido de serviço grátis",
      emoji: "🙋",
    },
    {
      icon: "bi-briefcase",
      text: "Cadastre-se como profissional e conquiste mais clientes",
      emoji: "💼",
    },
    {
      icon: "bi-rocket-takeoff",
      text: "Receba novos orçamentos e feche negócios reais",
      emoji: "🚀",
    },
    {
      icon: "bi-phone",
      text: "Comece agora e aumente sua carteira de clientes",
      emoji: "📲",
    },
    {
      icon: "bi-shield-lock",
      text: "Crie sua conta e tenha acesso a oportunidades exclusivas",
      emoji: "🔒",
    },
    {
      icon: "bi-graph-up",
      text: "Aumente sua visibilidade e alcance mais clientes",
      emoji: "📈",
    },
  ];

  return (
    <div className={styles.callToAction}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Comece Agora</h2>
          <p className={styles.subtitle}>
            Escolha como você quer usar a Bizora e transforme suas necessidades em resultados
          </p>
        </div>

        <div className={styles.ctaGrid}>
          {ctas.map((cta, index) => (
            <div key={index} className={styles.ctaCard}>
              <div className={styles.iconContainer}>
                <i className={`${cta.icon} ${styles.icon}`}></i>
              </div>
              <p className={styles.ctaText}>{cta.text}</p>
            </div>
          ))}
          <a className={styles.ctaButton} href={linkToRedirect}>
            Começar
            <i className="bi bi-arrow-right" style={{ position: "relative", top: "0.1rem" }}></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
