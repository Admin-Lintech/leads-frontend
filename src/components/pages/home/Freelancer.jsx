import React from "react";
import styles from "./Freelancer.module.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
// opcional: instale e use react-input-mask para máscara

const Freelancer = () => {
    return (
        <div className={styles.freelancer}>
            <h2 className={styles.title}>Seja um freelancer</h2>
            <p className={styles.subTitle}>Junte-se à nossa rede de profissionais!</p>
            <p className={styles.desc}>
                Preencha o formulário abaixo e comece a receber oportunidades perto de você.
            </p>

            <div className={`${styles.areaForm} ${styles.flexCenter}`}>
                <div className={styles.container}>
                    <div className={styles.areaFormInput}>
                        <label>E-mail</label>
                        <input type="email" placeholder="exemplo@email.com.br" />
                    </div>

                    <div className={styles.areaFormInput}>
                        <label>Telefone</label>
                        <input
                            type="text"
                            placeholder="99 99999-9999"
                        />
                    </div>

                    <div className={styles.areaFormInput}>
                        <button className="button-base">
                            <i className="bi bi-box-arrow-in-right"></i> Cadastre-se
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Freelancer;
