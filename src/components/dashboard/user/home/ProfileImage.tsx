import { useState } from "react";

import styles from "./ProfileImage.module.css";

export default function ProfileImage() {
  const [formData, setFormData] = useState({
    pesquisa: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <section className={styles.containerPerflImage}>
        <div className={styles.perfilImg}></div>

        <p className={styles.perfilName}>Olá, Fernanda!</p>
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
        <p className={styles.containerPesquisaDesc}>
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
        </p>
        <button className={styles.createProject}>+ Publicar projeto</button>
      </section>
    </>
  );
}
