import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "../../../../router/dashboardRoutes";
import { useAppSelector } from "../../../../stores";

import styles from "./ProfileImage.module.css";

export default function ProfileImage() {
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const [formData, setFormData] = useState({
    pesquisa: "",
  });

  // tipagem any de forma implicita
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateProject = () => {
    navigate(DashboardRoutes.CREATE_PROJECT);
  };

  return (
    <>
      <section className={styles.containerPerflImage}>
        <div className={styles.perfilImg}></div>

        <p className={styles.perfilName}>Olá, {user?.name || "Usuário"}!</p>
      </section>
      <p className={styles.descPefil}>
        Sua próxima oportunidade está aqui. Vamos encontrar novos clientes!
      </p>
      <section className={styles.containerPesquisa}>
        <input
          name="pesquisa"
          onChange={handleChange}
          value={formData.pesquisa}
          placeholder="Pesquisar"
          className={styles.inputform}
          type="text"
        />
        {/* <p className={styles.containerPesquisaDesc}>
          Pesquisas mais recentes:{" "}
          <span>
            {" "}
            <u>Remoto</u>
          </span>{" "}
          ,{" "}
          <span>
            <u>Design</u>
          </span>{" "}
          ,{" "}
          <span>
            <u>Informática</u>
          </span>{" "}
          ,{" "}
          <span>
            <u>Belém</u>
          </span>{" "}
        </p> */}
        <button className={styles.createProject} onClick={handleCreateProject}>
          + Publicar projeto
        </button>
      </section>
    </>
  );
}
