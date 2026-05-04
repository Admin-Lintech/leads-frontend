import styles from "./MainCall.module.css";

const MainCall = () => {
  return (
    <div className={styles.mainCall}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.quoteIcon}>
            <i className="bi bi-quote"></i>
          </div>

          <h2 className={styles.title}>
            Na Lead, quem precisa de serviços encontra quem oferece soluções. O cliente solicita de
            forma gratuita, e os profissionais têm a oportunidade de conquistar novos negócios todos
            os dias.
          </h2>

          <div className={styles.highlight}>
            <i className="bi bi-star-fill"></i>
            <span>Transformando necessidades em negócios fechados</span>
            <i className="bi bi-star-fill"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainCall;
