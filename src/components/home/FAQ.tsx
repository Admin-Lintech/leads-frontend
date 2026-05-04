import { useState } from "react";
import styles from "./FAQ.module.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "O que é a Lead?",
      answer:
        "A Lead é uma plataforma que conecta clientes que precisam de serviços a profissionais, empresas e negócios que oferecem essas soluções.",
    },
    {
      question: "Como funciona para o cliente?",
      answer:
        "Simples: o cliente publica sua necessidade de serviço gratuitamente e começa a receber propostas de profissionais interessados.",
    },
    {
      question: "Como funciona para o profissional ou empresa?",
      answer:
        "Profissionais e negócios podem visualizar os pedidos de serviço. Para ter acesso aos contatos dos clientes e fechar o negócio, é necessário ter um plano ativo na Lead.",
    },
    {
      question: "Preciso pagar para usar a Lead?",
      answer:
        "Cliente: não paga nada para publicar pedidos. Profissional/empresa: paga um plano para acessar contatos e aumentar as chances de fechar contratos.",
    },
    {
      question: "A Lead é segura?",
      answer:
        "Sim. Todos os cadastros passam por análise, e os clientes podem avaliar os serviços prestados, trazendo mais credibilidade e confiança para a comunidade.",
    },
    {
      question: "Como começar?",
      answer:
        "Clientes: publiquem seu pedido gratuitamente. Profissionais e empresas: cadastrem-se, escolham um plano e comecem a receber novas oportunidades.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Perguntas Frequentes</h2>
          <p className={styles.subtitle}>Tire suas dúvidas sobre como a Lead funciona</p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`${styles.faqItem} ${openIndex === index ? styles.open : ""}`}
            >
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span className={styles.questionText}>{faq.question}</span>
                <i className={`bi bi-chevron-down ${styles.chevron}`}></i>
              </button>

              <div className={styles.faqAnswer}>
                <div className={styles.answerContent}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.helpSection}>
          <div className={styles.helpCard}>
            <i className="bi bi-question-circle-fill"></i>
            <h3>Ainda tem dúvidas?</h3>
            <p>Entre em contato conosco e nossa equipe terá prazer em ajudar você</p>
            <a
              className={styles.contactButton}
              href="https://wa.me/5543991471175"
              target="_blank"
              style={{ textDecoration: "none" }}
            >
              Falar com Suporte
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
