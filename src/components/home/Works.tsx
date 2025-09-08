import React from "react";
import styles from "./Works.module.css";

const Works = () => {
  return (
    <div className={styles.works}>
      <h2 className={styles.title}>Como funciona?</h2>
      <p className={styles.subTitle}>
        É rápido, fácil e você encontra os melhores profissionais perto de você!
      </p>

      <div className={styles.passos}>
        <div className={styles.item}>
          <i className="bi bi-person-plus-fill"></i>
          <p className={styles.itemTitle}>Registrar</p>
          <p className={styles.itemDesc}>
            Crie seu perfil como pessoa fisica ou empresa de forma simples e rápida.
          </p>
        </div>

        <div className={styles.item}>
          <i className="bi bi-upload"></i>
          <p className={styles.itemTitle}>Publicar</p>
          <p className={styles.itemDesc}>
            Poste seus projetos para encontrar os profissionais ideais.
          </p>
        </div>

        <div className={styles.item}>
          <i className="bi bi-person-check-fill"></i>
          <p className={styles.itemTitle}>Conectar</p>
          <p className={styles.itemDesc}>
            Conecte-se com clientes próximos e inicie colaborações.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Works;
