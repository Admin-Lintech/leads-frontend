import React, { useState } from 'react';
import styles from "./NewOpportunities.module.css";

export default function NewOpportunities() {
  
  return (
    <>
        <p className={styles.title}>Novas oportunidades!</p>
        <p className={styles.desc}>Temos 15 novas oportunidades para você hoje!</p>

        <section className={styles.oportunidades}>
            <div className={styles.oportunidadesCard} >
                <div className={styles.oportunidadesCardTitle}>
                    <div className={styles.oportunidadesCardTitleIcon}>
                        <i className="bi bi-person-video2"></i>
                        <p>Deisgn</p>
                    </div>
                    <div className={styles.oportunidadesCardTitleQuant}>5</div>
                </div>

                <div className={styles.oportunidadesCardLocal}>
                    <div className={styles.oportunidadesCardTitleQuant}>2</div>
                    <p> <u>Em Belém</u> </p>
                </div>

                <div className={styles.oportunidadesCardLocal}>
                    <div className={styles.oportunidadesCardTitleQuant}>3</div>
                    <p><u>Remoto</u></p>
                </div>

                <p className={styles.oportunidadesCardTodas}>Ver todas</p>
            </div>
            <div className={styles.oportunidadesCard} >
                <div className={styles.oportunidadesCardTitle}>
                    <div className={styles.oportunidadesCardTitleIcon}>
                        <i className="bi bi-person-video2"></i>
                        <p>Deisgn</p>
                    </div>
                    <div className={styles.oportunidadesCardTitleQuant}>5</div>
                </div>

                <div className={styles.oportunidadesCardLocal}>
                    <div className={styles.oportunidadesCardTitleQuant}>2</div>
                    <p> <u>Em Belém</u> </p>
                </div>

                <div className={styles.oportunidadesCardLocal}>
                    <div className={styles.oportunidadesCardTitleQuant}>3</div>
                    <p><u>Remoto</u></p>
                </div>

                <p className={styles.oportunidadesCardTodas}>Ver todas</p>
            </div>
            <div className={styles.oportunidadesCard} >
                <div className={styles.oportunidadesCardTitle}>
                    <div className={styles.oportunidadesCardTitleIcon}>
                        <i className="bi bi-person-video2"></i>
                        <p>Deisgn</p>
                    </div>
                    <div className={styles.oportunidadesCardTitleQuant}>5</div>
                </div>

                <div className={styles.oportunidadesCardLocal}>
                    <div className={styles.oportunidadesCardTitleQuant}>2</div>
                    <p> <u>Em Belém</u> </p>
                </div>

                <div className={styles.oportunidadesCardLocal}>
                    <div className={styles.oportunidadesCardTitleQuant}>3</div>
                    <p><u>Remoto</u></p>
                </div>

                <p className={styles.oportunidadesCardTodas}>Ver todas</p>
            </div>
        </section>
    </>
  );
}
