import { Box, Typography, Container, Paper, Divider, Button, useTheme } from "@mui/material";
import { ArrowBack, Security } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import type { CustomPalette } from "@/theme/palette";

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  const theme = useTheme();

  return (
    <DashboardLayout>
      <Container maxWidth="lg" sx={{ py: 2 }}>
        <Box sx={{ mb: 3 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
            sx={{
              color: "#004AAD",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 500,
              padding: "8px 16px",
              mb: 2,
              "&:hover": {
                backgroundColor: "#E6EDF7",
              },
            }}
          >
            Voltar
          </Button>
        </Box>

        <Paper
          elevation={2}
          sx={{
            borderRadius: 3,
            border: "1px solid #B0C7E6",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${(theme.palette as CustomPalette).secondary.superDark} 100%)`,
              color: "white",
              p: 4,
              textAlign: "center",
            }}
          >
            <Security sx={{ fontSize: 48, mb: 2 }} />
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.5rem" },
                mb: 1,
              }}
            >
              Política de Privacidade da Bizora
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 300,
                opacity: 0.9,
                fontSize: { xs: "1rem", md: "1.2rem" },
              }}
            >
              Como coletamos, usamos e protegemos seus dados
            </Typography>
          </Box>

          <Box sx={{ p: { xs: 3, md: 4 } }}>
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="body1"
                sx={{
                  color: "#567BAD",
                  fontSize: "16px",
                  lineHeight: 1.6,
                  textAlign: "center",
                  fontStyle: "italic",
                }}
              >
                Última atualização: {new Date().toLocaleDateString("pt-BR")}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: "#B0C7E6" }} />

            {/* SEÇÃO 1: INTRODUÇÃO */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                1. Introdução
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: `4px solid ${theme.palette.secondary.main}`,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  A presente Política de Privacidade descreve como a Suprema Realce LTDA ("Bizora"),
                  inscrita no CNPJ sob nº 59.786.359/0001-89, coleta, utiliza, armazena, compartilha
                  e protege as informações pessoais dos seus usuários ("Usuários"), incluindo
                  Contratantes e Anunciantes, ao utilizar a plataforma Bizora. A plataforma Bizora
                  está comprometida em proteger a privacidade e os dados pessoais de seus Usuários,
                  em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018
                  - LGPD) e demais legislações aplicáveis. Ao utilizar a Plataforma Bizora, o
                  Usuário concorda com a coleta e o uso de suas informações conforme descrito nesta
                  Política de Privacidade.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 2: DADOS COLETADOS */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                2. Dados Coletados
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#FCFDFF",
                  p: 3,
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.secondary.main}`,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  A plataforma Bizora coleta diferentes tipos de informações para fornecer e
                  melhorar seus serviços. Os dados coletados podem incluir: <br />
                  <br />
                  2.1. Dados Cadastrais <br />
                  São as informações fornecidas pelo Usuário no momento do cadastro na plataforma,
                  tais como: <br />
                  • Nome completo ou Razão Social; <br />
                  • CPF ou CNPJ; <br />
                  • Endereço de e-mail; <br />
                  • Número de telefone; <br />
                  • Endereço completo; <br />
                  • Dados de pagamento (quando aplicável). <br />
                  <br />
                  2.2. Dados de Uso <br />
                  Informações sobre como o Usuário acessa e utiliza a Plataforma Bizora, incluindo:{" "}
                  <br />
                  • Endereço IP; <br />
                  • Tipo de navegador; <br />
                  • Páginas visitadas; <br />
                  • Tempo de permanência na plataforma; <br />
                  • Interações com anúncios e outros Usuários. <br />
                  <br />
                  2.3. Dados de Localização <br />
                  Informações sobre a localização do Usuário, caso o acesso seja feito por
                  dispositivo móvel e a permissão de localização seja concedida. <br />
                  <br />
                  2.4. Dados de Comunicação <br />
                  Registros de interações com o suporte da plataforma Bizora, incluindo chamadas
                  telefônicas (gravadas e armazenadas conforme item 7.b do texto original) e
                  mensagens.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                3. Tratamento de Dados Sensíveis
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: `4px solid ${theme.palette.primary.main}`,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  A plataforma Bizora reconhece a importância da proteção de dados sensíveis,
                  conforme definido pela LGPD. Dados sensíveis incluem, mas não se limitam a, origem
                  racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a
                  organização de caráter religioso, filosófico ou político, dados referentes à saúde
                  ou à vida sexual, dados genéticos ou biométricos. A Bizora se compromete a tratar
                  todos os dados sensíveis com a máxima confidencialidade e segurança, utilizando-os
                  estritamente para as finalidades para as quais foram coletados e com o
                  consentimento do titular, em conformidade com a LGPD. A Bizora não utilizará dados
                  sensíveis para fins discriminatórios ou que possam gerar qualquer tipo de
                  preconceito contra seus Usuários.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 4: COMPARTILHAMENTO DE DADOS */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                4. Finalidade do Uso dos Dados
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#FCFDFF",
                  p: 3,
                  borderRadius: 2,
                  border: "1px solid #B0C7E6",
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  Os dados coletados pela plataforma Bizora são utilizados para as seguintes
                  finalidades: •Fornecimento e Melhoria dos Serviços: Operar, manter, aprimorar e
                  personalizar a Plataforma Bizora, bem como desenvolver novos serviços.
                  •Gerenciamento de Contas: Criar e gerenciar as contas dos Usuários, verificar a
                  identidade e garantir a veracidade dos dados cadastrais. •Comunicação: Enviar
                  notificações, atualizações, informações sobre a conta e comunicações de marketing
                  (com consentimento, quando necessário). •Segurança e Prevenção de Fraudes:
                  Proteger a plataforma e os Usuários contra atividades fraudulentas, abusivas ou
                  ilegais. •Cumprimento Legal e Regulatório: Atender a obrigações legais e
                  regulatórias, incluindo a aplicação de sanções em caso de violação dos Termos de
                  Uso. •Análise e Pesquisa: Realizar análises estatísticas e pesquisas para entender
                  o comportamento dos Usuários e otimizar a plataforma.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 5: SEGURANÇA DOS DADOS */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                5. Compartilhamento de Dados
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#F0F9FF",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: "4px solid #10B981",
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  A empresa suprema Realce dona da plataforma Bizora não vende ou aluga as
                  informações pessoais dos Usuários a terceiros. O compartilhamento de dados ocorre
                  apenas nas seguintes situações: •Com Anunciantes/Contratantes: Para viabilizar a
                  conexão entre Contratantes e Anunciantes, dados de contato são compartilhados após
                  a aquisição de leads, conforme item 5.b do texto original. •Com Prestadores de
                  Serviços: Empresas terceirizadas que auxiliam na operação da plataforma, como
                  processadores de pagamento, serviços de hospedagem, análise de dados, entre
                  outros. Esses prestadores de serviços são contratualmente obrigados a proteger a
                  confidencialidade e a segurança dos dados. •Com Autoridades Legais: Em resposta a
                  solicitações legais, ordens judiciais ou processos legais, ou para estabelecer ou
                  exercer nossos direitos legais ou defender-nos contra reivindicações legais. •Em
                  Caso de Fusão ou Aquisição: Em caso de fusão, aquisição, venda de ativos ou
                  transição de serviço para outro provedor, as informações dos Usuários podem ser
                  transferidas como parte do ativo da empresa, mediante aviso prévio. •Com
                  Consentimento do Usuário: Em outras situações, com o consentimento explícito do
                  Usuário.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: theme.palette.secondary.main,
                  }}
                />
                6. Direitos dos Usuários
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: `4px solid ${theme.palette.primary.main}`,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  De acordo com a LGPD, os Usuários da plataforma Bizora possuem os seguintes
                  direitos em relação aos seus dados pessoais: •Confirmação e Acesso: Direito de
                  confirmar a existência de tratamento e acessar os dados pessoais que a Bizora
                  possui sobre o Usuário. •Correção: Direito de solicitar a correção de dados
                  incompletos, inexatos ou desatualizados. •Anonimização, Bloqueio ou Eliminação:
                  Direito de solicitar a anonimização, bloqueio ou eliminação de dados
                  desnecessários, excessivos ou tratados em desconformidade com a LGPD.
                  •Portabilidade: Direito de solicitar a portabilidade dos dados a outro fornecedor
                  de serviço ou produto, mediante requisição expressa. •Eliminação: Direito de
                  solicitar a eliminação dos dados pessoais tratados com o consentimento do titular,
                  exceto nas hipóteses previstas em lei. •Informação sobre Compartilhamento: Direito
                  de obter informações sobre as entidades públicas e privadas com as quais a
                  plataforma Bizora realizou uso compartilhado de dados. •Revogação do
                  Consentimento: Direito de revogar o consentimento a qualquer momento, sem que isso
                  afete a legalidade do tratamento realizado antes da revogação. •Oposição: Direito
                  de se opor ao tratamento de dados pessoais em caso de descumprimento da LGPD. Para
                  exercer esses direitos, o Usuário pode entrar em contato com a plataforma Bizora
                  através dos canais de atendimento disponíveis na plataforma.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                7. Cookies e Tecnologias
              </Typography>

              <Box
                sx={{
                  backgroundColor: "#FCFDFF",
                  p: 3,
                  borderRadius: 2,
                  border: "1px solid #B0C7E6",
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  A plataforma Bizora emprega medidas de segurança técnicas e administrativas para
                  proteger os dados pessoais dos Usuários contra acesso não autorizado, perda,
                  destruição ou alteração. Essas medidas incluem, mas não se limitam a:
                  •Criptografia de dados; •Controles de acesso rigorosos; •Monitoramento contínuo de
                  sistemas; •Treinamento de funcionários sobre privacidade e proteção de dados. É
                  importante ressaltar que nenhuma transmissão de dados pela internet é 100% segura.
                  Embora a plataforma Bizora se esforce para proteger as informações pessoais, não
                  pode garantir a segurança absoluta dos dados transmitidos para a plataforma.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 8: RETENÇÃO DE DADOS */}
            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                8. Retenção de Dados
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#FFF9E6",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: "4px solid #F59E0B",
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  A plataforma Bizora retém os dados pessoais dos Usuários pelo tempo necessário
                  para cumprir as finalidades para as quais foram coletados, incluindo o cumprimento
                  de obrigações legais, regulatórias, fiscais e contábeis. Após o término do período
                  de retenção, os dados serão eliminados ou anonimizados, salvo se houver
                  necessidade de manutenção para cumprimento de obrigação legal ou regulatória.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mb: 6 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: (theme) => theme.palette.secondary.main,
                  }}
                />
                9. Alterações na Política de Privacidade
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: (theme) => `4px solid ${theme.palette.secondary.main}`,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  A plataforma Bizora poderá alterar esta Política de Privacidade a qualquer
                  momento, a seu exclusivo critério. As novas disposições entrarão em vigor 10 (dez)
                  dias após a publicação na Plataforma Bizora. Caso o Usuário não concorde com as
                  alterações, deverá informar a plataforma Bizora no prazo de 5 (cinco) dias a
                  partir da publicação das modificações. A ausência de manifestação no prazo
                  estipulado será interpretada como aceitação tácita das novas condições, e o
                  contrato continuará vinculando as partes, conforme item 4.a do texto original.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{
                  color: "#001A3D",
                  fontWeight: 700,
                  mb: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: theme.palette.secondary.main,
                  }}
                />
                10. Contato
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#FCFDFF",
                  p: 3,
                  borderRadius: 2,
                  border: "1px solid #B0C7E6",
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    color: "#001A3D",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                  }}
                >
                  Para quaisquer dúvidas ou solicitações relacionadas a esta Política de Privacidade
                  ou ao tratamento de dados pessoais, o Usuário pode entrar em contato com a
                  plataforma Bizora através dos canais de atendimento disponíveis na plataforma.
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 4, borderColor: "#B0C7E6" }} />

            <Box
              sx={{
                textAlign: "center",
                backgroundColor: "#E6EDF7",
                p: 3,
                borderRadius: 2,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "#567BAD",
                  fontWeight: 500,
                }}
              >
                Estamos comprometidos com a proteção da sua privacidade e o cumprimento da LGPD.
                <br />
                Esta política é parte integrante dos nossos Termos de Uso.
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </DashboardLayout>
  );
}
