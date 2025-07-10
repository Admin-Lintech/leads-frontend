import React, { useState, useEffect } from "react";
import styles from "./Services.module.css";

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    getServices();
  }, []);

  const getServices = () => {
    setServices([
      { name: "Aparelhos Eletrônicos" },
      { name: "Eletrodomésticos" },
      { name: "Eletrodomésticos" },
      { name: "Eletrodomésticos" },
      { name: "Eletrodomésticos" },
      { name: "Eletrodomésticos" },
      { name: "Eletrodomésticos" },
      { name: "Eletrodomésticos" },
    ]);
  };

  return (
    <div className={styles.services}>
      <h2 className={styles.title}><strong>Navegue por Serviços</strong></h2>
      <p className={styles.subTitle}>
        Uma variedade de profissionais para atender às suas necessidades específicas.
      </p>

      <div className={`${styles.servicesItens} ${styles.flexCenter}`}>
        {services.map((service, index) => (
          <div key={index} className={`${styles.itemCard} ${styles.flexCenter}`}>
            <p>{service.name}</p>
          </div>
        ))}
      </div>

      <button className={styles.buttonBase}>Ver todas as Serviços</button>
    </div>
  );
};

export default Services;
