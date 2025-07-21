import React from "react";
import styles from "./PerfilImage.module.css";

export default function PerfilImage() {
  return (
   <section className={styles.containerPerflImage}>
        <div className={styles.perfilImg}></div>
       <div className={styles.inputFile}>
            <label htmlFor="fotoPerfil">Escolher Foto</label>
            <input type="file" name="fotoPerfil" id="fotoPerfil" />
        </div>
        <button className={styles.removerFoto}>Remover foto</button>
   </section>
  );
}
