import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthRoutes } from "@/router/authRoutes";
import styles from "./Freelancer.module.css";
import 'bootstrap-icons/font/bootstrap-icons.css';

const Freelancer = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (email.trim()) {
      // Redirecionar para registro com o email
      navigate(AuthRoutes.REGISTER, { state: { email: email.trim() } });
    }
  };

  return (
    <div className={styles.freelancer}>
      <h2 className={styles.title}>Seja um freelancer</h2>
      <p className={styles.subTitle}>Junte-se à nossa rede de profissionais!</p>
      <p className={styles.desc}>
        Preencha o formulário abaixo e comece a receber oportunidades perto de você.
      </p>

      <div className={`${styles.areaForm} ${styles.flexCenter}`}>
        <div className={styles.container}>
          <form onSubmit={handleSubmit}>
            <div className={styles.areaFormInput}>
              <label>E-mail</label>
              <input
                type="email"
                placeholder="exemplo@email.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.areaFormInput}>
              <button className="button-base" type="submit">
                <i className="bi bi-box-arrow-in-right"></i> Cadastre-se
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Freelancer;
