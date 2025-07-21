import React, { useState } from 'react';
import styles from "./DadosPessoais.module.css";
import { IMaskInput } from 'react-imask';

export default function DadosPessoais() {
    const [formData, setFormData] = useState({
    cnpj: '12.345.678/0001-95',
    razao: 'herick Marra',
    endereco: '',
    numero: '',
    cidade: '',
    cidade: '',
    cep: '',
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
            <h2 className={styles.titlePessoais}>Dados Pessoais</h2>
            <p >Editar meus dados    <i className="bi bi-pencil-square" ></i></p>
        </div>
        <hr className={styles.hr} />


        <form onSubmit={handleSubmit} className={styles.formContainer}>

      <div className={styles.formArea}>
        <label className={styles.labelform}>CNPJ <span>Somente numeros</span></label>
       <IMaskInput
        mask="00.000.000/0000-00"
        value={formData.cnpj}
        onAccept={(value) => setFormData(prev => ({ ...prev, cnpj: value }))}
        name="cnpj"
        className={styles.inputform}
        required
        />
      </div>

      <div className={styles.formArea}>
        <label className={styles.labelform}>Razão social*</label>
        <input
          type="text"
          name="razao"
          value={formData.razao}
          onChange={handleChange}
          className={styles.inputform}
          required
        />
      </div>

      <div className={styles.formArea}>
        <label className={styles.labelform}>Razão social*</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={styles.inputform}
          required
        />
      </div>

      <div className={styles.formArea}>
        <label className={styles.labelform}>Contato*</label>
         <IMaskInput
        mask="(00) 0 0000-0000"
        value={formData.contato}
        onAccept={(value) =>
        setFormData(prev => ({
            ...prev,
            contato: value,
        }))
        }
        name="contato"
        style={{ paddingLeft: '55px' }} 
        className={styles.inputform}
        required
      />
        <div className={styles.numberSelect}>
            +55 <span>></span>
        </div>
      </div>

          
      <div style={{ width: '100%' }} className={styles.formArea}>
        <label className={styles.labelform}>CEP*</label>

        <div className={styles.containerFormCep}>
            <IMaskInput
            mask="00000-000"
            value={formData.cep}
            onAccept={(value) => setFormData(prev => ({ ...prev, cep: value }))}
            name="cep"
            placeholder='Ex. 123456000'
            style={{ width: '100px' }}
            className={styles.inputform}
            required
            />
            <p>Somente Numeros</p>
        </div>
      </div>



    <div style={{ width: '35%' }} className={styles.formArea}>
        <label className={styles.labelform}>Endereço</label>
        <input
          type="email"
          name="endereco"
          placeholder='Ex. Avenida Leads Negocios'
          value={formData.endereco}
          onChange={handleChange}
          className={styles.inputform}
          required
        />
      </div>

      <div style={{ width: '10%' }} className={styles.formArea}>
        <label className={styles.labelform}>Número</label>
        <input
          type="text"
          name="numero"
          value={formData.numero}
          onChange={handleChange}
          className={styles.inputform}
          placeholder='Número'
          required
        />
      </div>

      <div style={{ width: '25%' }} className={styles.formArea}>
        <label className={styles.labelform}>Complemento</label>
        <input
          type="email"
          name="complemento"
          placeholder='Apartamento, sala, conjunto, etc'
          value={formData.complemento}
          onChange={handleChange}
          className={styles.inputform}
          required
        />
      </div>

      <div style={{ width: '15%' }} className={styles.formArea}>
        <label className={styles.labelform}>Cidade</label>
        <input
          type="email"
          name="cidade"
          placeholder='Cidade'
          value={formData.cidade}
          onChange={handleChange}
          className={styles.inputform}
          required
        />
      </div>
       <div style={{ width: '15%' }} className={styles.formArea}>
        <label className={styles.labelform}>Estado</label>
        <input
          type="email"
          name="estado"
          placeholder='Estado'
          value={formData.estado}
          onChange={handleChange}
          className={styles.inputform}
          required
        />
      </div>
    </form>
    </>
  );
}
