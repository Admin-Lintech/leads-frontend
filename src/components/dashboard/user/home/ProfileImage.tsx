import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "../../../../router/dashboardRoutes";
import { useAppSelector } from "../../../../stores";
import { Search } from "@mui/icons-material";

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

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (formData.pesquisa.trim()) {
      navigate(DashboardRoutes.PUBLISHED_PROJECTS, {
        state: { searchKeywords: formData.pesquisa.trim() },
      });
    }
  };

  const handleSearchKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") {
      handleSearchSubmit(event);
    }
  };

  return (
    <>
      <section className={styles.containerPerflImage}>
        <div className={styles.perfilImg}>
          <img src={user?.profile_image_path || `https://placehold.co/150x150/004AAD/FFFFFF?text=${encodeURIComponent(user?.name?.slice(0, 1) || 'U')}`} alt={`Foto de perfil de ${user?.name || 'Usuário'}`} />
        </div>

        <p className={styles.perfilName}>Olá, {user?.name || "Usuário"}!</p>
      </section>
      <p className={styles.descPefil}>
        Sua próxima oportunidade está aqui. Vamos encontrar novos clientes!
      </p>
      <section className={styles.containerPesquisa}>
        <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
          <div className={styles.searchContainer}>
            <input
              name="pesquisa"
              onChange={handleChange}
              onKeyPress={handleSearchKeyPress}
              value={formData.pesquisa}
              placeholder="Pesquisar"
              className={styles.inputform}
              type="text"
            />
            <button type="submit" className={styles.searchButton}>
              <Search />
            </button>
          </div>
        </form>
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
