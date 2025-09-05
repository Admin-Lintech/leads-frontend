import {
  Box,
  Typography,
  Container,
  Paper,
  Divider,
  Button,
} from "@mui/material";
import { ArrowBack, Security } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

export default function PrivacyPolicy() {
  const navigate = useNavigate();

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
              background: "linear-gradient(135deg, #1588BE 0%, #001E47 100%)",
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
              Política de Privacidade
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
                    backgroundColor: "#1588BE",
                  }}
                />
                1. Introdução
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI O TEXTO DE INTRODUÇÃO DA POLÍTICA DE PRIVACIDADE
                Este espaço deve conter a introdução explicando o compromisso 
                da empresa com a privacidade dos dados dos usuários.
              */}
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: "4px solid #1588BE",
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
                  [TEXTO DE INTRODUÇÃO DA POLÍTICA DE PRIVACIDADE SERÁ INSERIDO AQUI]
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
                    backgroundColor: "#1588BE",
                  }}
                />
                2. Dados Coletados
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI A LISTA DE DADOS COLETADOS
                Este espaço deve especificar quais tipos de dados pessoais
                são coletados pela plataforma e como são obtidos.
              */}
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
                  [LISTA DETALHADA DOS DADOS COLETADOS SERÁ INSERIDA AQUI]
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 3: COMO USAMOS OS DADOS */}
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
                    backgroundColor: "#1588BE",
                  }}
                />
                3. Como Usamos os Dados
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI COMO OS DADOS SÃO UTILIZADOS
                Este espaço deve explicar todas as finalidades para as quais
                os dados coletados são utilizados pela empresa.
              */}
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: "4px solid #fe8008",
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
                  [EXPLICAÇÃO SOBRE COMO OS DADOS SÃO UTILIZADOS SERÁ INSERIDA AQUI]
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
                    backgroundColor: "#1588BE",
                  }}
                />
                4. Compartilhamento de Dados
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS REGRAS DE COMPARTILHAMENTO
                Este espaço deve explicar em que situações os dados podem
                ser compartilhados com terceiros e sob quais condições.
              */}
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
                  [REGRAS E SITUAÇÕES DE COMPARTILHAMENTO DE DADOS SERÃO INSERIDAS AQUI]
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
                    backgroundColor: "#1588BE",
                  }}
                />
                5. Segurança dos Dados
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS MEDIDAS DE SEGURANÇA
                Este espaço deve detalhar as medidas técnicas e organizacionais
                adotadas para proteger os dados dos usuários.
              */}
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
                  [MEDIDAS DE SEGURANÇA E PROTEÇÃO DOS DADOS SERÃO INSERIDAS AQUI]
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 6: DIREITOS DOS USUÁRIOS */}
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
                    backgroundColor: "#1588BE",
                  }}
                />
                6. Direitos dos Usuários
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI OS DIREITOS DOS USUÁRIOS
                Este espaço deve listar todos os direitos dos usuários em relação
                aos seus dados pessoais (acesso, correção, exclusão, etc.).
              */}
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: "4px solid #fe8008",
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
                  [LISTA DOS DIREITOS DOS USUÁRIOS SERÁ INSERIDA AQUI]
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 7: COOKIES E TECNOLOGIAS */}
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
                    backgroundColor: "#1588BE",
                  }}
                />
                7. Cookies e Tecnologias
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI INFORMAÇÕES SOBRE COOKIES
                Este espaço deve explicar o uso de cookies e outras tecnologias
                de rastreamento utilizadas na plataforma.
              */}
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
                  [INFORMAÇÕES SOBRE COOKIES E TECNOLOGIAS SERÃO INSERIDAS AQUI]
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
                    backgroundColor: "#1588BE",
                  }}
                />
                8. Retenção de Dados
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS POLÍTICAS DE RETENÇÃO
                Este espaço deve explicar por quanto tempo os dados são mantidos
                e os critérios para exclusão dos mesmos.
              */}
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
                  [POLÍTICAS DE RETENÇÃO E EXCLUSÃO DE DADOS SERÃO INSERIDAS AQUI]
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 9: ALTERAÇÕES DA POLÍTICA */}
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
                    backgroundColor: "#1588BE",
                  }}
                />
                9. Alterações da Política
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS REGRAS SOBRE ALTERAÇÕES
                Este espaço deve explicar como e quando a política pode ser
                alterada e como os usuários serão notificados.
              */}
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: "4px solid #1588BE",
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
                  [REGRAS SOBRE ALTERAÇÕES DA POLÍTICA SERÃO INSERIDAS AQUI]
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 10: CONTATO DO DPO */}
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
                    backgroundColor: "#1588BE",
                  }}
                />
                10. Contato
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS INFORMAÇÕES DE CONTATO DO DPO
                Este espaço deve conter as informações de contato do encarregado
                de dados (DPO) e canais para exercer direitos sobre dados pessoais.
              */}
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
                  [INFORMAÇÕES DE CONTATO DO DPO E CANAIS PARA EXERCER DIREITOS SERÃO INSERIDAS AQUI]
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
