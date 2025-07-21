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
          <i className="bi bi-bar-chart-line-fill"></i>
          <p className={styles.itemTitle}>Passo 1</p>
          <p className={styles.itemDesc}>
            Descrição do passo 1, Descrição do passo 1, Descrição do passo 1
          </p>
        </div>

        <div className={styles.item}>
          <i className="bi bi-bar-chart-line-fill"></i>
          <p className={styles.itemTitle}>Passo 2</p>
          <p className={styles.itemDesc}>
            Descrição do passo 1, Descrição do passo 1, Descrição do passo 1
          </p>
        </div>

        <div className={styles.item}>
          <i className="bi bi-bar-chart-line-fill"></i>
          <p className={styles.itemTitle}>Passo 3</p>
          <p className={styles.itemDesc}>
            Descrição do passo 1, Descrição do passo 1, Descrição do passo 1
          </p>
        </div>
      </div>
    </div>
  );
};

export default Works;
