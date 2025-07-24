import React, { useState } from 'react';
import styles from "./ActButtons.module.css";

export default function ActButtons() {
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
    <section className={styles.areaButtons}>
      <div className={styles.areaButtonsSave}>
        <button>Salvar alterações</button>
        <button><u>Descartar alterações</u></button>
      </div>
        <button className={styles.remoceAcount}>Excluir minha conta</button>
    </section>

        
    </>
  );
}
