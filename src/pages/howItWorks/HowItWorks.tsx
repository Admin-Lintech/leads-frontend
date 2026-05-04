import React from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  People,
  Business,
  Security,
  Help,
  PlayArrow,
  CheckCircle,
  Star,
  VerifiedUser,
  ThumbUp,
} from "@mui/icons-material";

const HowItWorks: React.FC = () => {
  return (
    <DashboardLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          align="center"
          sx={{ mb: 4, fontWeight: 700, color: "primary.main" }}
        >
          Como Funciona a Plataforma Lead
        </Typography>
        <Typography
          variant="body1"
          paragraph
          align="center"
          sx={{ mb: 4, fontSize: "1.1rem", color: "text.secondary" }}
        >
          A Lead é uma plataforma inovadora que conecta clientes a profissionais, empresas e
          negócios de diferentes segmentos. Nosso objetivo é simplificar a forma como serviços são
          contratados e oferecidos, criando uma ponte direta entre quem precisa de uma solução e
          quem pode fornecê-la.
        </Typography>
        <Typography
          variant="body1"
          paragraph
          align="center"
          sx={{ mb: 6, fontSize: "1.1rem", color: "text.secondary" }}
        >
          Valorizamos qualidade, transparência e confiança, garantindo que cada interação seja clara
          e segura.
        </Typography>{" "}
        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4 }}>
          <Box sx={{ flex: 1 }}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                borderRadius: 3,
                background: "background.paper",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <People sx={{ mr: 2, color: "primary.main", fontSize: 30 }} />
                <Typography
                  variant="h5"
                  gutterBottom
                  sx={{ fontWeight: 600, color: "primary.main" }}
                >
                  Para Clientes
                </Typography>
              </Box>
              <Typography variant="body1" paragraph sx={{ color: "text.primary" }}>
                A Lead facilita a contratação de serviços em poucos passos:
              </Typography>
              <Typography variant="body1" component="div">
                <Box sx={{ display: "flex", alignItems: "flex-start", mb: 1 }}>
                  <CheckCircle sx={{ mr: 1, color: "success.main", mt: 0.5 }} />
                  <Box sx={{ color: "text.primary" }}>
                    <strong>Publicar Projeto</strong>
                    <br />O cliente descreve gratuitamente sua necessidade de serviço na plataforma,
                    detalhando prazos, orçamento estimado e expectativas.
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start", mb: 1 }}>
                  <CheckCircle sx={{ mr: 1, color: "success.main", mt: 0.5 }} />
                  <Box sx={{ color: "text.primary" }}>
                    <strong>Receber Propostas</strong>
                    <br />
                    Profissionais e empresas interessados entram em contato enviando propostas
                    personalizadas de acordo com a demanda publicada.
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                  <CheckCircle sx={{ mr: 1, color: "success.main", mt: 0.5 }} />
                  <Box sx={{ color: "text.primary" }}>
                    <strong>Contratar com Segurança</strong>
                    <br />O cliente pode comparar as opções recebidas, analisar perfis, avaliações
                    de outros usuários e escolher o profissional que melhor atende às suas
                    necessidades.
                  </Box>
                </Box>
              </Typography>
            </Paper>
          </Box>

          <Box sx={{ flex: 1 }}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                borderRadius: 3,
                background: "background.paper",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Business sx={{ mr: 2, color: "primary.main", fontSize: 30 }} />
                <Typography
                  variant="h5"
                  gutterBottom
                  sx={{ fontWeight: 600, color: "primary.main" }}
                >
                  Para Profissionais e Empresas
                </Typography>
              </Box>
              <Typography variant="body1" paragraph sx={{ color: "text.primary" }}>
                A Lead é uma vitrine de oportunidades para quem deseja expandir seus negócios e
                conquistar novos clientes:
              </Typography>
              <Typography variant="body1" component="div">
                <Box sx={{ display: "flex", alignItems: "flex-start", mb: 1 }}>
                  <CheckCircle sx={{ mr: 1, color: "success.main", mt: 0.5 }} />
                  <Box sx={{ color: "text.primary" }}>
                    <strong>Criar Perfil Profissional</strong>
                    <br />O cadastro é simples e rápido. Profissionais e empresas podem destacar
                    suas especialidades, experiências e portfólio.
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start", mb: 1 }}>
                  <CheckCircle sx={{ mr: 1, color: "success.main", mt: 0.5 }} />
                  <Box sx={{ color: "text.primary" }}>
                    <strong>Acessar Pedidos em Aberto</strong>
                    <br />É possível visualizar em tempo real os serviços publicados pelos clientes
                    e identificar as melhores oportunidades.
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                  <CheckCircle sx={{ mr: 1, color: "success.main", mt: 0.5 }} />
                  <Box sx={{ color: "text.primary" }}>
                    <strong>Conectar-se e Fechar Negócios</strong>
                    <br />
                    Para acessar os contatos dos clientes e enviar propostas diretamente, é
                    necessário possuir um plano ativo Lead, garantindo prioridade e maior
                    visibilidade.
                  </Box>
                </Box>
              </Typography>
            </Paper>
          </Box>
        </Box>
        <Box sx={{ mt: 8, mb: 6 }}>
          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 3,
              background: "primary.main",
              color: "primary.contrastText",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Security sx={{ mr: 2, fontSize: 30 }} />
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }} color="primary.main">
                Segurança e Credibilidade
              </Typography>
            </Box>
            <Typography variant="body1" paragraph sx={{ color: "text.primary" }}>
              A Lead prioriza a construção de uma comunidade segura e confiável:
            </Typography>
            <Typography variant="body1" component="ul" sx={{ pl: 3 }} color="text.primary">
              <li>
                <strong>Análise de Cadastros:</strong> todos os perfis passam por uma verificação
                antes de serem liberados.
              </li>
              <li>
                <strong>Avaliações Transparentes:</strong> clientes podem avaliar os serviços
                prestados, criando um histórico de reputação para cada profissional.
              </li>
              <li>
                <strong>Ambiente Confiável:</strong> garantimos que a interação entre clientes e
                prestadores ocorra com máxima transparência.
              </li>
            </Typography>
          </Paper>
        </Box>
        <Box sx={{ mt: 4 }}>
          <Typography
            variant="h5"
            gutterBottom
            sx={{ color: "primary.main", fontWeight: 600, mb: 3 }}
          >
            Perguntas Frequentes (FAQ)
          </Typography>
          <Accordion
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
              sx={{
                backgroundColor: "background.paper",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", fontWeight: 600 }}>
                O que é a Lead?
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: "background.paper" }}>
              <Typography sx={{ color: "text.primary" }}>
                Uma plataforma que conecta clientes em busca de serviços a profissionais, empresas e
                negócios que oferecem soluções qualificadas.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
              sx={{
                backgroundColor: "background.paper",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", fontWeight: 600 }}>
                Como funciona para o cliente?
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: "background.paper" }}>
              <Typography sx={{ color: "text.primary" }}>
                O cliente publica sua necessidade gratuitamente, recebe propostas de profissionais e
                escolhe quem melhor atende às suas expectativas.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
              sx={{
                backgroundColor: "background.paper",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", fontWeight: 600 }}>
                Como funciona para o profissional ou empresa?
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: "background.paper" }}>
              <Typography sx={{ color: "text.primary" }}>
                Profissionais e empresas podem visualizar os pedidos de serviço. Para acessar os
                contatos dos clientes e fechar contratos, é necessário contratar um plano ativo.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
              sx={{
                backgroundColor: "background.paper",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", fontWeight: 600 }}>
                Preciso pagar para usar a Lead?
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: "background.paper" }}>
              <Typography component="div" sx={{ color: "text.primary" }}>
                <ul>
                  <li>
                    <strong>Clientes:</strong> não pagam para publicar pedidos.
                  </li>
                  <li>
                    <strong>Profissionais/empresas:</strong> precisam de um plano ativo para acessar
                    contatos e ampliar as chances de fechamento de negócios.
                  </li>
                </ul>
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
              sx={{
                backgroundColor: "background.paper",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", fontWeight: 600 }}>
                A Lead é segura?
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: "background.paper" }}>
              <Typography sx={{ color: "text.primary" }}>
                Sim. Realizamos análise de cadastros e disponibilizamos avaliações de clientes,
                garantindo credibilidade e confiança na comunidade.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": { display: "none" },
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "primary.main" }} />}
              sx={{
                backgroundColor: "background.paper",
                "&:hover": { backgroundColor: "action.hover" },
              }}
            >
              <Typography variant="h6" sx={{ color: "primary.main", fontWeight: 600 }}>
                Como começar?
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: "background.paper" }}>
              <Typography component="div" sx={{ color: "text.primary" }}>
                <ul>
                  <li>
                    <strong>Clientes:</strong> publiquem seu pedido gratuitamente e recebam
                    propostas.
                  </li>
                  <li>
                    <strong>Profissionais/empresas:</strong> cadastrem-se, ativem um plano e comecem
                    a conquistar novas oportunidades.
                  </li>
                </ul>
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Box>
        <Box sx={{ mt: 4 }}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
              background: "background.paper",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="h5"
              gutterBottom
              sx={{ color: "primary.main", fontWeight: 600, display: "flex", alignItems: "center" }}
            >
              ⚖️ Responsabilidades
            </Typography>
            <Typography variant="body1" paragraph sx={{ color: "text.primary" }}>
              A Lead atua exclusivamente como intermediadora tecnológica, facilitando a conexão
              entre clientes e prestadores de serviços.
            </Typography>
            <Typography variant="body1" paragraph sx={{ color: "text.primary" }}>
              Não nos responsabilizamos por:
            </Typography>
            <Typography variant="body1" component="ul" sx={{ pl: 3, color: "text.primary" }}>
              <li>Acordos firmados entre as partes,</li>
              <li>Pagamentos realizados fora da plataforma,</li>
              <li>Execução ou qualidade final dos serviços.</li>
            </Typography>
            <Typography variant="body1" paragraph sx={{ color: "text.primary" }}>
              Toda a negociação, contratação e entrega é de responsabilidade exclusiva de clientes e
              prestadores.
            </Typography>
          </Paper>
        </Box>
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Typography
            variant="h5"
            gutterBottom
            sx={{ color: "primary.main", fontWeight: 600, mb: 3 }}
          >
            Vídeo Explicativo
          </Typography>
          <Box
            sx={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              maxWidth: "100%",
              bgcolor: "#000",
              borderRadius: 3,
              border: "2px solid",
              borderColor: "divider",
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/yq5uhdJc5cY"
              title="Como Funciona a Lead"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
              }}
            />
          </Box>
        </Box>
      </Container>
    </DashboardLayout>
  );
};
export default HowItWorks;
