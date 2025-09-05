import { Box, Typography, Container, Paper, Divider, Button } from "@mui/material";
import { ArrowBack, Gavel } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

export default function TermsOfService() {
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
              background: "linear-gradient(135deg, #fe8008 0%, #001E47 100%)",
              color: "white",
              p: 4,
              textAlign: "center",
            }}
          >
            <Gavel sx={{ fontSize: 48, mb: 2 }} />
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.5rem" },
                mb: 1,
              }}
            >
              Termos de Uso
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 300,
                opacity: 0.9,
                fontSize: { xs: "1rem", md: "1.2rem" },
              }}
            >
              Condições gerais de uso da plataforma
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
                    backgroundColor: "#fe8008",
                  }}
                />
                1. Termos e condições da Plataforma Bizora
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI O TEXTO DE INTRODUÇÃO DOS TERMOS DE USO
                Este espaço deve conter a introdução geral dos termos, 
                explicando o que são e como se aplicam à plataforma.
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
                  A empresa Suprema Realce LTDA (“Bizora”),inscrita no CNPJ sob nº
                  59.786.359/0001-89, é uma pessoa jurídica de direito privado prestadora de
                  serviços de anúncios online, realizados entre promitentes contratantes
                  (“Contratante”) e promitentes Anunciantes de serviço (“Anunciantes”),a empresa
                  Suprema Realce dona da plataforma Bizora . Por intermédio destes Termos e
                  Condições Gerais de Uso (“Termos”),A Plataforma Bizora apresenta aos usuários em
                  geral, Contratantes e Anunciantes (em conjunto denominados “Usuários”) as
                  condições essenciais para o uso dos serviços oferecidos na Plataforma Bizora . Ao
                  utilizar a Plataforma Bizora ou utilizar os serviços ofertados pela a Plataforma
                  Bizora, os Usuários aceitam e se submetem às condições destes Termos e às
                  Políticas de Privacidade, bem como a todos os documentos anexos a estes.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 2: DEFINIÇÕES */}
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
                    backgroundColor: "#fe8008",
                  }}
                />
                2. CAPACIDADE PARA CADASTRAR-SE:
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
                  a. Os serviços da empresa Suprema Realce dona da plataforma Bizora estão
                  disponíveis para pessoas físicas e pessoas jurídicas regularmente inscritas nos
                  cadastros de contribuintes federal e estaduais que tenham capacidade legal para
                  contratá-los. Não podem utilizá-los, assim, pessoas que não gozem dessa
                  capacidade, inclusive menores de idade ou pessoas que tenham sido inabilitadas na
                  plataforma Bizora, temporária ou definitivamente. Ficam, desde já, os Usuários
                  advertidos das sanções legais cominadas pelo Código Civil.
                  <br />
                  b. É vedada a criação de mais de um cadastro por Usuário. Em caso de
                  multiplicidade de cadastros elaborados por um só Usuário, a plataforma Bizora
                  reserva-se o direito de, a seu exclusivo critério e sem necessidade de prévia
                  anuência ou comunicação aos Usuários, inabilitar todos os cadastros existentes e
                  impedir eventuais cadastros futuros vinculados a estes. i. Somente será permitida
                  a vinculação de um cadastro por CPF , não podendo haver duplicidade de dados em
                  nenhum caso.
                  <br />
                  c. A plataforma Bizora pode unilateralmente excluir o cadastro dos Usuários quando
                  verificado que a conduta do Usuário é ou será prejudicial ou ofensiva a outros
                  Usuários, a plataforma Bizora e seus funcionários ou a terceiros.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 3: USO DA PLATAFORMA */}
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
                    backgroundColor: "#fe8008",
                  }}
                />
                3. CADASTRO
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS REGRAS DE USO DA PLATAFORMA
                Este espaço deve conter as regras de como a plataforma
                deve ser utilizada, direitos e deveres dos usuários.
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
                  a. É necessário o preenchimento completo de todos os dados pessoais exigidos pela
                  a plataforma Bizora no momento do cadastramento, para que o Usuário esteja
                  habilitado a utilizar a Plataforma.
                  <br />
                  b. É de exclusiva responsabilidade dos Usuários fornecer, atualizar e garantir a
                  veracidade dos dados cadastrais, não cabendo a plataforma Bizora qualquer tipo de
                  responsabilidade civil e/ou criminal resultante de dados inverídicos, incorretos
                  ou incompletos fornecidos pelos Usuários.
                  <br />
                  c. A plataforma Bizora se reserva o direito de utilizar todos os meios válidos e
                  possíveis para identificar seus Usuários, bem como solicitar dados adicionais e
                  documentos que entenda serem pertinentes, a fim de conferir os dados pessoais
                  informados.
                  <br />
                  d. Caso a plataforma Bizora considere um cadastro, ou as informações nele
                  contidas, suspeito de conter dados errôneos ou inverídicos, a plataforma Bizora se
                  reserva o direito de suspender, temporária ou definitivamente, o Usuário
                  responsável pelo cadastramento, assim como impedir e bloquear qualquer publicidade
                  ou cadastro de Serviços, bem como cancelar anúncios publicados por este, sem
                  prejuízo de outras medidas que entenda necessárias e oportunas. No caso de
                  aplicação de quaisquer destas sanções, não assistirá aos Usuários direito a
                  qualquer tipo de indenização ou ressarcimento por perdas e danos, lucros cessantes
                  ou danos morais.
                  <br />
                  e. O Usuário acessará sua conta por meio de apelido (login) e senha,
                  comprometendo-se a não informar a terceiros esses dados, responsabilizando-se
                  integralmente pelo uso que deles seja feito.
                  <br />
                  f. O Usuário compromete-se a notificar a plataforma Bizora imediatamente, por meio
                  dos canais de contato mantidos pela plataforma Bizora,na Plataforma, a respeito de
                  qualquer uso não autorizado de sua conta. O Usuário será o único responsável pelas
                  operações efetuadas em sua conta, uma vez que o acesso só será possível mediante a
                  utilização de senha de seu exclusivo conhecimento.
                  <br />
                  g. Em nenhuma hipótese será permitida a cessão, venda, aluguel ou outra forma de
                  transferência da conta. Não se permitirá, ainda, a criação de novos cadastros por
                  pessoas cujos cadastros originais tenham sido cancelados por infrações às
                  políticas da plataforma Bizora.
                  <br />
                  h. O apelido que o Usuário utiliza na plataforma Bizora não poderá guardar
                  semelhança com o nome da plataforma Bizora. Tampouco poderá ser utilizado qualquer
                  apelido que insinue ou sugira que os Serviços serão prestados pela plataforma
                  Bizora ou que façam parte de promoções suas. Também serão eliminados apelidos
                  considerados ofensivos ou que infrinjam a legislação em vigor.
                  <br />
                  i. Não é permitido aos Anunciantes se apresentarem aos Contratantes como
                  funcionários, Anunciantes de serviço ou contratados da plataforma Bizora, bem como
                  utilizarem o nome, marca ou logo da plataforma Bizora. Os Contratantes entendem
                  que os Anunciantes não são subordinados a plataforma Bizora de nenhuma forma.
                  <br />
                  j. A plataforma Bizora se reserva o direito de, unilateralmente e sem prévio
                  aviso, recusar qualquer solicitação de cadastro e de cancelar um cadastro
                  previamente aceito.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 4: RESPONSABILIDADES */}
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
                    backgroundColor: "#fe8008",
                  }}
                />
                4. MODIFICAÇÕES DOS TERMOS E CONDIÇÕES GERAIS
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS RESPONSABILIDADES DOS USUÁRIOS
                Este espaço deve conter as responsabilidades tanto da empresa
                quanto dos usuários da plataforma.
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
                  a. A plataforma Bizora poderá alterar, a qualquer tempo e a seu único e exclusivo
                  critério, estes Termos. Os novos Termos entrarão em vigor 10 (dez) dias depois de
                  publicados na Plataforma Bizora. No prazo de 5 (cinco) dias contados a partir da
                  publicação das modificações, o Usuário deverá informar, caso não concorde com os
                  termos alterados. Nesse caso, o vínculo contratual deixará de existir, desde que
                  não haja contas ou dívidas em aberto. Não havendo manifestação no prazo
                  estipulado, entender-se-á que o Usuário aceitou tacitamente os novos Termos, e o
                  contrato continuará vinculando as partes. i. As alterações não vigorarão em
                  relação a negociações entre Anunciante e Contratante já iniciados ao tempo em que
                  tais alterações sejam publicadas. Apenas para estes, os Termos valerão com a
                  redação anterior.
                  <br />
                  b. Os serviços oferecidos pelo a empresa Suprema Realce dona da plataforma Bizora
                  poderão ser diferentes para cada região do país. Estes Termos deverão ser
                  interpretados de acordo com a região em que foi efetuado o cadastro do Anunciante.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 5: LIMITAÇÕES E PROIBIÇÕES */}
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
                    backgroundColor: "#fe8008",
                  }}
                />
                5. ACEITE DE ORÇAMENTOS
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS LIMITAÇÕES E PROIBIÇÕES
                Este espaço deve conter o que é proibido fazer na plataforma
                e as limitações de uso.
              */}
              <Box
                sx={{
                  backgroundColor: "#FFF5F5",
                  p: 3,
                  borderRadius: 2,
                  borderLeft: "4px solid #f44336",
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
                  a. No Modelo de Utilização dos leads ( Conexões ), os Contratantes prestarão
                  informações básicas sobre os Serviços que pretendem contratar e os Orçamentos
                  serão disponibilizados aos Anunciantes que poderão, de livre vontade, escolher se
                  terão acesso às informações de contato do Contratante.
                  <br />
                  b. Os dados de contato do Contratante somente serão disponibilizados ao Anunciante
                  após o pagamento das quantidades de leads ( Conexões ) que ele escolheu .
                  <br />
                  c. O Anunciante reconhece que, a comprar os leads para visualizar os dados de
                  contato do Contratante, ele apenas pagará para ter acesso a estes dados, não
                  podendo responsabilizar a plataforma Bizora pelo insucesso de uma eventual
                  negociação com o Contratante, qualquer que seja o motivo, incluindo dados
                  cadastrais desatualizados ou incorretos inseridos pelo Contratante.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 6: ALTERAÇÕES DOS TERMOS */}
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
                    backgroundColor: "#fe8008",
                  }}
                />
                6. PRIVACIDADE DA INFORMAÇÃO
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS REGRAS SOBRE ALTERAÇÕES
                Este espaço deve explicar como e quando os termos podem
                ser alterados e como os usuários serão notificados.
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
                  a. Todas as informações ou os dados pessoais prestados pelo Usuário da plataforma
                  Bizora são protegidos para maiores informações consulte a Política de Privacidade
                  da plataforma Bizora.
                </Typography>
              </Box>
            </Box>

            {/* SEÇÃO 7: CONTATO */}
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
                    backgroundColor: "#fe8008",
                  }}
                />
                7. TARIFAS
              </Typography>
              {/* 
                COMENTÁRIO: ADICIONAR AQUI AS INFORMAÇÕES DE CONTATO
                Este espaço deve conter as informações de como entrar
                em contato em caso de dúvidas sobre os termos.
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
                  a. Os Anunciantes poderão adquirir a quantidade de leads que ele quiser ,
                  resgatáveis que servirão com leads usados para acionar as funcionalidades da
                  Plataforma Bizora, principalmente o acesso aos contatos dos Contratantes.
                  <br />
                  b. Os leads poderão ser adquiridas online na plataforma Bizora ou por meio do
                  atendimento, sendo claro que todas as interações com o time de atendimento serão
                  gravadas e armazenadas nos termos da Política de Privacidade da empresa Suprema
                  Realce dona da plataforma Bizora.
                  <br />
                  c. Os leads são pessoais e intransferíveis e estão vinculadas à conta do
                  Anunciante.
                  <br />
                  d. O preço e disponibilidade dos leads estão sujeitos a alterações sem aviso
                  prévio, podendo haver variação dinâmica baseada em fatores como local, tipo e
                  oferta de orçamentos.
                  <br />
                  e. O a empresa Suprema Realce dona da plataforma Bizora poderá oferecer condições
                  especiais para a aquisição de moedas ou atendimento personalizado para
                  profissionais que se destaquem na utilização da plataforma.
                  <br />
                  f. O Anunciante é o único responsável por verificar se a quantidade correta de
                  leads que foi adicionada ou deduzida de sua conta durante qualquer transação. É
                  obrigação do Anunciante informar a plataforma Bizora sobre qualquer falha ou erro.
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
                Este documento constitui um acordo legal entre você e nossa plataforma.
                <br />
                Ao utilizar nossos serviços, você concorda com todos os termos aqui estabelecidos.
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </DashboardLayout>
  );
}
