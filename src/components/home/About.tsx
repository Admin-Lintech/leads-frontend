import styles from "./About.module.css";

const About = () => {
  return (
    <div className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Sobre a Bizora</h2>
          
          <div className={styles.textContent}>
            <p className={styles.paragraph}>
              A Bizora é uma plataforma inovadora que conecta clientes a profissionais, empresas e
              negócios de diferentes áreas. Aqui, quem precisa de um serviço publica seu pedido de
              forma gratuita, e quem oferece soluções tem a oportunidade de conquistar novos clientes
              de maneira rápida, prática e segura.
            </p>
            
            <p className={styles.paragraph}>
              Nosso objetivo é simplificar a forma como pessoas e empresas se conectam, criando um
              ambiente confiável onde os clientes economizam tempo e os profissionais expandem seus
              negócios. A Bizora funciona como uma ponte direta entre a necessidade e a solução,
              valorizando a qualidade, a transparência e o resultado final.
            </p>
            
            <p className={styles.paragraph}>
              Seja você um cliente em busca de praticidade ou um profissional em busca de mais
              oportunidades, a Bizora é o lugar certo para transformar necessidades em negócios
              fechados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
