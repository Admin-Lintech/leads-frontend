import styles from "./WhoWeAre.module.css";

const WhoWeAre = () => {
  return (
    <div className={styles.whoWeAre}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Quem Somos</h2>
          
          <div className={styles.textContent}>
            <p className={styles.paragraph}>
              Somos mais do que uma plataforma digital: somos um ecossistema de conexões
              inteligentes. Acreditamos que cada pedido de serviço é uma oportunidade de crescimento,
              tanto para quem busca quanto para quem oferece.
            </p>
            
            <p className={styles.paragraph}>
              Na Bizora, nossa missão é democratizar o acesso a serviços e oportunidades de negócios,
              eliminando barreiras, aproximando pessoas e fortalecendo profissionais de todos os
              segmentos.
            </p>
            
            <p className={styles.paragraph}>
              Nossos valores são baseados em confiança, inovação e acessibilidade. Trabalhamos
              todos os dias para garantir que clientes encontrem o que precisam com facilidade e que
              profissionais conquistem novos contratos de forma justa e transparente.
            </p>
            
            <p className={styles.paragraph}>
              Com a Bizora, todos ganham: clientes resolvem seus problemas com agilidade e
              profissionais ampliam suas chances de sucesso.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
