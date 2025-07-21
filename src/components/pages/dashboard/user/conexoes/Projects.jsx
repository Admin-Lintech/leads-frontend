import React, { useState } from 'react';
import styles from "./Projects.module.css";

export default function Conexoes() {


  
  return (
    <>
      <div className={styles.header}>
        <p className={styles.title} >Projetos publicados</p>
        <div className={styles.headerOrder}>
          <p className={styles.orderDesc}>Ordenar por</p>
          <div className={styles.containerSelect}>Mais recentes <div className={styles.selectArrow}>></div></div>
        </div>
      </div>

      <div className={styles.containerProjects}>
        <div className={styles.containerProjectCard}>
          <div className={styles.HeaderCard}>
            <div className={styles.titleHeader}>
              <p className={styles.tt}> Preciso de um site</p>
              <p className={styles.desc} >Belém - Pará</p>
            </div>
            <div className={styles.icones}>
              <i class="bi bi-award-fill"></i>
              <i className="bi bi-exclamation-octagon-fill"></i>
            </div>
          </div>

          <p className={styles.descProject} >Lorem ipsum, dolor sit amet consectetur adipisicing elit. Saepe veritatis repellat iusto illum cum provident labore architecto impedit, libero atque corporis voluptatibus aut voluptas? Asperiores tempore ut in error ea.
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti ad at aperiam blanditiis nisi incidunt sequi saepe, vol
            <span><u>Expandir</u></span>
          </p>
          <p className={styles.datePost}>Postado em 04/06/2025 às 20:12</p>

          <div className={styles.containerTags}>
          <div className={styles.tags}>
              <div className={styles.tag}>Remoto</div>
              <div className={styles.tag}>Tecnologia</div>
              <div className={styles.tag}>Sites</div>
              <div className={styles.tag}>Programação</div>
          </div>
          <p><u>Mais Detalhes</u></p>
          </div>
        </div>

        <div className={styles.containerProjectCard}>
          <div className={styles.HeaderCard}>
            <div className={styles.titleHeader}>
              <p className={styles.tt}> Preciso de um site</p>
              <p className={styles.desc} >Belém - Pará</p>
            </div>
            <div className={styles.icones}>
              <i class="bi bi-award-fill"></i>
              <i className="bi bi-exclamation-octagon-fill"></i>
            </div>
          </div>

          <p className={styles.descProject} >Lorem ipsum, dolor sit amet consectetur adipisicing elit. Saepe veritatis repellat iusto illum cum provident labore architecto impedit, libero atque corporis voluptatibus aut voluptas? Asperiores tempore ut in error ea.
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti ad at aperiam blanditiis nisi incidunt sequi saepe, vol
            <span><u>Expandir</u></span>
          </p>
          <p className={styles.datePost}>Postado em 04/06/2025 às 20:12</p>

          <div className={styles.containerTags}>
          <div className={styles.tags}>
              <div className={styles.tag}>Remoto</div>
              <div className={styles.tag}>Tecnologia</div>
              <div className={styles.tag}>Sites</div>
              <div className={styles.tag}>Programação</div>
          </div>
          <p><u>Mais Detalhes</u></p>
          </div>
        </div>
      </div>

      
    </>
  );
}
