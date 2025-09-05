import styles from "./CallToAction.module.css";

const CallToAction = () => {
  const ctas = [
    {
      icon: "bi-person-raised-hand",
      text: "Publique seu pedido de serviço grátis",
      emoji: "🙋"
    },
    {
      icon: "bi-briefcase",
      text: "Cadastre-se como profissional e conquiste mais clientes",
      emoji: "💼"
    },
    {
      icon: "bi-rocket-takeoff",
      text: "Receba novos orçamentos e feche negócios reais",
      emoji: "🚀"
    },
    {
      icon: "bi-phone",
      text: "Comece agora e aumente sua carteira de clientes",
      emoji: "📲"
    },
    {
      icon: "bi-shield-lock",
      text: "Crie sua conta e tenha acesso a oportunidades exclusivas",
      emoji: "🔒"
    }
  ];

  return (
    <div className={styles.callToAction}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Comece Agora</h2>
          <p className={styles.subtitle}>Escolha como você quer usar a Bizora e transforme suas necessidades em resultados</p>
        </div>
        
        <div className={styles.ctaGrid}>
          {ctas.map((cta, index) => (
            <div key={index} className={styles.ctaCard}>
              <div className={styles.iconContainer}>
                <span className={styles.emoji}>{cta.emoji}</span>
                <i className={`${cta.icon} ${styles.icon}`}></i>
              </div>
              <p className={styles.ctaText}>{cta.text}</p>
              <button className={styles.ctaButton}>
                Começar
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
