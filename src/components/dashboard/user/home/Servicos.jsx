import React, { useState } from 'react';
import styles from "./Servicos.module.css";

export default function Servicos() {
    const [formData, setFormData] = useState({
    cnpj: '12.345.678/0001-95',
    razao: 'herick Marra',
    endereco: '',
    numero: '',
    cidade: '',
    cidade: '',
    estado: '',
    email: 'email@gmail.com',
    contato: '(61) 996445487',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Nome: ${formData.nome}\nEmail: ${formData.email}`);
    // Aqui você pode fazer um fetch ou axios para enviar os dados para uma API
  };
  return (
    <>
        <div className={styles.titlePessoaisContainer}>
            <h2 className={styles.titlePessoais}>Servicos</h2>
            <p >Editar serviços   <i className="bi bi-pencil-square" ></i></p>
        </div>
        <hr className={styles.hr} />


        <form onSubmit={handleSubmit} className={styles.formContainer}>

      <div className={styles.tipoServico}>
        <label className={styles.labelform}>Tipo de serviço que sua empresa oferece:</label>
        <input
          type="text"
          name="servico"
          value={formData.servico}
          onChange={handleChange}
          className={styles.inputform}
          placeholder='Adicionar serviço'
          required
          disabled
        />
        <div className={styles.local}>
            Local <span>></span>
        </div>
      </div>

      <div className={styles.areaInteresse}>
        <label className={styles.labelform}>Tipo de serviço que sua empresa oferece:</label>
        <input
          type="text"
          name="servico"
          value={formData.servico}
          onChange={handleChange}
          className={styles.inputform}
          style={{ paddingTop: '17px' , paddingBottom: "17px" }}
          required
          disabled
        />
        <div className={styles.areasInteresseAdd}>
           <span>+</span><u>Adicionar </u>  
        </div>
      </div>

    </form>
    </>
  );
}
