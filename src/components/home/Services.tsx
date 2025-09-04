import React from "react";
import { useAppSelector } from "@/stores";
import styles from "./Services.module.css";
import { Link } from "react-router-dom";
import { DashboardRoutes } from "@/router/dashboardRoutes";

const Services = () => {
  const { freelancerTypes } = useAppSelector((state) => state.project);

  return (
    <div className={styles.services}>
      <h2 className={styles.title}><strong>Navegue por Serviços</strong></h2>
      <p className={styles.subTitle}>
        Uma variedade de profissionais para atender às suas necessidades específicas.
      </p>

      <div className={`${styles.servicesItens} ${styles.flexCenter}`}>
        {freelancerTypes.map((service, index) => (
          <div key={index} className={`${styles.itemCard} ${styles.flexCenter}`}>
            <p>{service.name}</p>
          </div>
        ))}
      </div>

      <Link to={DashboardRoutes.PUBLISHED_PROJECTS} style={{
        marginTop: "1rem",
        display: "block",
      }}>Ver todos os Serviços</Link>
    </div>
  );
};

export default Services;
