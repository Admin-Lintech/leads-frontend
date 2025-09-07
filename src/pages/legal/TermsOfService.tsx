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
                Termos e condições da Plataforma Bizora
              </Typography>
              <Box
                sx={{
                  backgroundColor: "#E6EDF7",
                  p: 3,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.7,
                    whiteSpace: "pre-line",
                  }}
                >
                  A empresa Suprema Realce LTDA (“Bizora”), inscrita no CNPJ sob nº
                  59.786.359/0001-89, é uma pessoa jurídica de direito privado prestadora de
                  serviços de anúncios online, realizados entre promitentes contratantes
                  (“Contratante”) e promitentes Anunciantes de serviço (“Anunciantes”), a
                  empresa Suprema Realce dona da plataforma Bizora.
                  {"\n"}
                  Por intermédio destes Termos e Condições Gerais de Uso (“Termos”), a
                  Plataforma Bizora apresenta aos usuários em geral, Contratantes e Anunciantes
                  (em conjunto denominados “Usuários”) as condições essenciais para o uso dos
                  serviços oferecidos na Plataforma Bizora.
                  {"\n"}
                  Ao utilizar a Plataforma Bizora ou utilizar os serviços ofertados pela a
                  Plataforma Bizora, os Usuários aceitam e se submetem às condições destes
                  Termos e às Políticas de Privacidade, bem como a todos os documentos anexos a
                  estes.
                  {"\n\n"}
                  2. CAPACIDADE PARA CADASTRAR-SE:
                  {"\n"}
                  a. Os serviços da empresa Suprema Realce dona da plataforma Bizora estão
                  disponíveis para pessoas físicas e pessoas jurídicas regularmente inscritas
                  nos cadastros de contribuintes federal e estaduais que tenham capacidade
                  legal para contratá-los. Não podem utilizá-los, assim, pessoas que não gozem
                  dessa capacidade, inclusive menores de idade ou pessoas que tenham sido
                  inabilitadas na plataforma Bizora, temporária ou definitivamente. Ficam,
                  desde já, os Usuários advertidos das sanções legais cominadas pelo Código
                  Civil.
                  {"\n"}
                  b. É vedada a criação de mais de um cadastro por Usuário. Em caso de
                  multiplicidade de cadastros elaborados por um só Usuário, a plataforma
                  Bizora reserva-se o direito de, a seu exclusivo critério e sem necessidade
                  de prévia anuência ou comunicação aos Usuários, inabilitar todos os cadastros
                  existentes e impedir eventuais cadastros futuros vinculados a estes.
                  {"\n"}
                  i. Somente será permitida a vinculação de um cadastro por CPF, não
                  podendo haver duplicidade de dados em nenhum caso.
                  {"\n"}
                  c. A plataforma Bizora pode unilateralmente excluir o cadastro dos Usuários
                  quando verificado que a conduta do Usuário é ou será prejudicial ou ofensiva
                  a outros Usuários, a plataforma Bizora e seus funcionários ou a terceiros.
                  {"\n\n"}
                  3. CADASTRO
                  {"\n"}
                  a. É necessário o preenchimento completo de todos os dados pessoais exigidos
                  pela a plataforma Bizora no momento do cadastramento, para que o Usuário
                  esteja habilitado a utilizar a Plataforma.
                  {"\n"}
                  b. É de exclusiva responsabilidade dos Usuários fornecer, atualizar e
                  garantir a veracidade dos dados cadastrais, não cabendo a plataforma Bizora
                  qualquer tipo de responsabilidade civil e/ou criminal resultante de dados
                  inverídicos, incorretos ou incompletos fornecidos pelos Usuários.
                  {"\n"}
                  c. A plataforma Bizora se reserva o direito de utilizar todos os meios
                  válidos e possíveis para identificar seus Usuários, bem como solicitar dados
                  adicionais e documentos que entenda serem pertinentes, a fim de conferir os
                  dados pessoais informados.
                  {"\n"}
                  d. Caso a plataforma Bizora considere um cadastro, ou as informações nele
                  contidas, suspeito de conter dados errôneos ou inverídicos, a plataforma
                  Bizora se reserva o direito de suspender, temporária ou definitivamente, o
                  Usuário responsável pelo cadastramento, assim como impedir e bloquear
                  qualquer publicidade ou cadastro de Serviços, bem como cancelar anúncios
                  publicados por este, sem prejuízo de outras medidas que entenda necessárias e
                  oportunas. No caso de aplicação de quaisquer destas sanções, não assistirá
                  aos Usuários direito a qualquer tipo de indenização ou ressarcimento por
                  perdas e danos, lucros cessantes ou danos morais.
                  {"\n"}
                  e. O Usuário acessará sua conta por meio de apelido (login) e senha,
                  comprometendo-se a não informar a terceiros esses dados, responsabilizando-se
                  integralmente pelo uso que deles seja feito.
                  {"\n"}
                  f. O Usuário compromete-se a notificar a plataforma Bizora imediatamente, por
                  meio dos canais de contato mantidos pela plataforma Bizora, na Plataforma, a
                  respeito de qualquer uso não autorizado de sua conta. O Usuário será o único
                  responsável pelas operações efetuadas em sua conta, uma vez que o acesso só
                  será possível mediante a utilização de senha de seu exclusivo conhecimento.
                  {"\n"}
                  g. Em nenhuma hipótese será permitida a cessão, venda, aluguel ou outra forma
                  de transferência da conta. Não se permitirá, ainda, a criação de novos
                  cadastros por pessoas cujos cadastros originais tenham sido cancelados por
                  infrações às políticas da plataforma Bizora.
                  {"\n"}
                  h. O apelido que o Usuário utiliza na plataforma Bizora não poderá guardar
                  semelhança com o nome da plataforma Bizora. Tampouco poderá ser utilizado
                  qualquer apelido que insinue ou sugira que os Serviços serão prestados pela
                  plataforma Bizora ou que façam parte de promoções suas. Também serão
                  eliminados apelidos considerados ofensivos ou que infrinjam a legislação em
                  vigor.
                  {"\n"}
                  i. Não é permitido aos Anunciantes se apresentarem aos Contratantes como
                  funcionários, Anunciantes de serviço ou contratados da plataforma Bizora, bem
                  como utilizarem o nome, marca ou logo da plataforma Bizora. Os Contratantes
                  entendem que os Anunciantes não são subordinados a plataforma Bizora de
                  nenhuma forma.
                  {"\n"}
                  j. A plataforma Bizora se reserva o direito de, unilateralmente e sem prévio
                  aviso, recusar qualquer solicitação de cadastro e de cancelar um cadastro
                  previamente aceito.
                  {"\n\n"}
                  4. MODIFICAÇÕES DOS TERMOS E CONDIÇÕES GERAIS
                  {"\n"}
                  a. A plataforma Bizora poderá alterar, a qualquer tempo e a seu único e
                  exclusivo critério, estes Termos. Os novos Termos entrarão em vigor 10 (dez)
                  dias depois de publicados na Plataforma Bizora. No prazo de 5 (cinco) dias
                  contados a partir da publicação das modificações, o Usuário deverá informar,
                  caso não concorde com os termos alterados. Nesse caso, o vínculo contratual
                  deixará de existir, desde que não haja contas ou dívidas em aberto. Não
                  havendo manifestação no prazo estipulado, entender-se-á que o Usuário aceitou
                  tacitamente os novos Termos, e o contrato continuará vinculando as partes.
                  {"\n"}
                  i. As alterações não vigorarão em relação a negociações entre Anunciante e
                  Contratante já iniciados ao tempo em que tais alterações sejam publicadas.
                  Apenas para estes, os Termos valerão com a redação anterior.
                  {"\n"}
                  b. Os serviços oferecidos pelo a empresa Suprema Realce dona da plataforma
                  Bizora poderão ser diferentes para cada região do país. Estes Termos deverão
                  ser interpretados de acordo com a região em que foi efetuado o cadastro do
                  Anunciante.
                  {"\n\n"}
                  5. ACEITE DE ORÇAMENTOS
                  {"\n"}
                  a. No Modelo de Utilização dos leads ( Conexões ), os Contratantes prestarão
                  informações básicas sobre os Serviços que pretendem contratar e os Orçamentos
                  serão disponibilizados aos Anunciantes que poderão, de livre vontade,
                  escolher se terão acesso às informações de contato do Contratante.
                  {"\n"}
                  b. Os dados de contato do Contratante somente serão disponibilizados ao
                  Anunciante após o pagamento das quantidades de leads ( Conexões ) que ele
                  escolheu .
                  {"\n"}
                  c. O Anunciante reconhece que, a comprar os leads para visualizar os dados de
                  contato do Contratante, ele apenas pagará para ter acesso a estes dados, não
                  podendo responsabilizar a plataforma Bizora pelo insucesso de uma eventual
                  negociação com o Contratante, qualquer que seja o motivo, incluindo dados
                  cadastrais desatualizados ou incorretos inseridos pelo Contratante.
                  {"\n\n"}
                  6. PRIVACIDADE DA INFORMAÇÃO
                  {"\n"}
                  a. Todas as informações ou os dados pessoais prestados pelo Usuário da
                  plataforma Bizora são protegidos para maiores informações consulte a Política
                  de Privacidade da plataforma Bizora.
                  {"\n\n"}
                  7. TARIFAS
                  {"\n"}
                  a. Os Anunciantes poderão adquirir a quantidade de leads que ele quiser ,
                  resgatáveis que servirão com leads usados para acionar as funcionalidades da
                  Plataforma Bizora, principalmente o acesso aos contatos dos Contratantes.
                  {"\n"}
                  b. Os leads poderão ser adquiridas online na plataforma Bizora ou por meio do
                  atendimento, sendo claro que todas as interações com o time de atendimento
                  serão gravadas e armazenadas nos termos da Política de Privacidade da empresa
                  Suprema Realce dona da plataforma Bizora.
                  {"\n"}
                  c. Os leads são pessoais e intransferíveis e estão vinculadas à conta do
                  Anunciante.
                  {"\n"}
                  d. O preço e disponibilidade dos leads estão sujeitos a alterações sem aviso
                  prévio, podendo haver variação dinâmica baseada em fatores como local, tipo e
                  oferta de orçamentos.
                  {"\n"}
                  e. O a empresa Suprema Realce dona da plataforma Bizora poderá oferecer
                  condições especiais para a aquisição de moedas ou atendimento personalizado
                  para profissionais que se destaquem na utilização da plataforma.
                  {"\n"}
                  f. O Anunciante é o único responsável por verificar se a quantidade correta
                  de leads que foi adicionada ou deduzida de sua conta durante qualquer
                  transação. É obrigação do Anunciante informar a plataforma Bizora sobre
                  qualquer falha ou erro.
                  {"\n\n"}
                  8. POLÍTICA DE CANCELAMENTO
                  {"\n"}
                  a. Os valores pagos pelo anunciante não serão devolvidos ao anunciante ,
                  caso o anunciante decida parar de usar a Plataforma Bizora.
                  {"\n"}
                  b. os valores terão validade de 1 ( Mês) a partir do momento da aquisição.
                  Após esse período, os valores serão descontados da conta do anunciante, que
                  não poderá reclamar nenhum direito sobre elas.
                  {"\n"}
                  i. A plataforma Bizora poderá criar condições especiais de validação dos
                  leads na plataforma para casos específicos ou ofertas pontuais.
                  {"\n"}
                  c. O Anunciante que não deseje realizar a renovação automática do Modelo de
                  Utilização de Moedas deverá, em até 7 (sete) dias após a renovação automática
                  e apenas caso não tenha utilizado Moedas adquiridas em razão da renovação,
                  informar a plataforma Bizora que não deseja efetuar a renovação. Após esse
                  período, será cobrada multa no valor de 20% do valor contratado em razão da
                  rescisão. Caso o Anunciante tenha utilizado Moedas referente à renovação, não
                  será permitida a rescisão.
                  {"\n\n"}
                  9. SERVIÇOS E ANÚNCIOS E ORÇAMENTOS PROIBIDOS
                  {"\n"}
                  a. A plataforma Bizora é uma Plataforma de classificados online de Serviços,
                  estando proibida a veiculação de qualquer anúncio ou pedido de orçamento de
                  venda, aluguel, troca ou qualquer forma de transferência de posse ou
                  propriedade de qualquer bem móvel ou imóvel.
                  {"\n"}
                  b. Estão proibidas também a veiculação de anúncios de serviços ilegais de
                  acordo com a legislação vigente ou que possam ser considerados ofensivos a
                  terceiros.
                  {"\n"}
                  c. Aplataforma Bizora excluirá, unilateralmente e sem qualquer comunicação
                  prévia, aquele Usuário que desrespeitar as regras contidas nesta seção.
                  {"\n"}
                  d. A plataforma Bizora não realiza uma curadoria prévia dos anúncios
                  veiculados na Plataforma.
                  {"\n"}
                  e. Qualquer Usuário ou pessoa física ou jurídica que se sentir ofendido por
                  qualquer anúncio veiculado na Plataforma poderá requisitar a plataforma
                  Bizora que exclua aquele anúncio da Plataforma, pelos seus canais de
                  atendimento.
                  {"\n\n"}
                  11. SISTEMA DE QUALIFICAÇÃO DOS PRESTADORES
                  {"\n"}
                  a. Os Anunciantes aceitam e se submetem ao sistema de qualificação adotado
                  pela a plataforma Bizora.
                  {"\n"}
                  b. Os Anunciantes concordam que a plataforma Bizora poderá cancelar, excluir
                  ou suspender por tempo indeterminado cadastros que apresentem qualificações
                  negativas de forma reiterada.
                  {"\n"}
                  c. Os Anunciantes entendem que as contas são pessoais e intransferíveis. A
                  plataforma Bizora poderá suspender ou excluir, sem aviso prévio, qualquer
                  Anunciante em caso de suspeita de transferência, onerosa ou não, para
                  qualquer terceiro.
                  {"\n"}
                  d. Não assistirá aos Anunciantes qualquer tipo de indenização ou
                  ressarcimento por perdas e danos, lucros cessantes e danos morais, em razão
                  da qualificação atribuída aos Serviços anunciados.
                  {"\n"}
                  e. Tendo em vista que os comentários postados são opiniões pessoais dos
                  Usuários, estes serão responsáveis pelas opiniões publicadas na Plataforma,
                  seja perante a plataforma Bizora, perante os Anunciantes, terceiros, órgãos
                  governamentais ou demais Usuários do site, isentando a plataforma Bizora de
                  qualquer responsabilidade relativa à veiculação dos comentários.
                  {"\n"}
                  i. A plataforma Bizora não excluíra comentários ou qualificações sobre os
                  Anunciantes. Somente o Usuário responsável pelo comentário ou qualificação
                  poderá remover ou alterar os comentários ou qualificações.
                  {"\n"}
                  f. A plataforma Bizora se reserva o direito de excluir unilateralmente e a
                  seu exclusivo critério, comentários que contenham e cadastros de Usuários que
                  pratiquem:
                  {"\n"}
                  i. Ofensa à honra, imagem, reputação e dignidade de terceiros;
                  ii. Pornografia, pedofilia, e outras modalidades de satisfação sexual;
                  iii. Racismo ou discriminação de qualquer natureza;
                  iv. Bullying, Stalking ou qualquer outra espécie de constrangimento ilegal
                  ou assédio;
                  v. Manifesta violação a direito autoral ou direito de imagem;
                  vi. Utilização de marcas, símbolos, logotipos ou emblemas de terceiros;
                  vii. Instigação ou apologia à prática de crimes, como tráfico ou uso de
                  entorpecentes, estupro, homicídio, estelionato, dentre outros;
                  viii. Erros ou suspeita de equívocos.
                  {"\n\n"}
                  12. OBRIGAÇÕES DOS USUÁRIOS
                  {"\n"}
                  a. O anunciante deve ter capacidade legal para prestar o serviço.
                  {"\n"}
                  b. Em virtude da plataforma Bizora não figurar como parte nas transações de
                  contratação dos Serviços que se realizam entre os Usuários, a
                  responsabilidade por todas as obrigações delas decorrentes, sejam fiscais,
                  trabalhistas, consumeristas ou de qualquer outra natureza, será
                  exclusivamente do Contratante, do Anunciante ou de ambos, conforme o caso. Na
                  hipótese de interpelação judicial que tenha como Réu a plataforma Bizora,
                  cujos fatos fundem-se em ações do Anunciante, este será chamado ao processo,
                  devendo arcar com todos os ônus que daí decorram, incluindo despesas com
                  taxas, emolumentos, acordos, honorários advocatícios entre outros. Por não
                  figurar como parte nas transações que se realizam entre os Usuários,a
                  plataforma Bizora também não pode obrigar os Usuários a honrarem suas
                  obrigações ou a efetivarem a negociação.
                  {"\n"}
                  c. O Anunciante deverá ter em mente que, na medida em que atue como um
                  fornecedor de serviços, sua oferta o vincula, nos termos do artigo 30 do
                  Código de Defesa do Consumidor e do artigo 429 do Código Civil, cujo
                  cumprimento poderá ser exigido judicialmente pelo Contratante
                  {"\n"}
                  d. A plataforma Bizora não se responsabiliza pelas obrigações tributárias que
                  recaiam sobre as atividades dos Usuários. Assim como estabelece a legislação
                  pertinente em vigor, o Contratante deverá exigir nota fiscal do Anunciante em
                  suas transações. O Anunciante, nos moldes da lei vigente,
                  responsabilizar-se-á pelo cumprimento da integralidade das obrigações
                  oriundas de suas atividades, notadamente aquelas referentes a tributos
                  incidentes.
                  {"\n\n"}
                  13. PRÁTICAS VEDADAS
                  {"\n"}
                  a. É terminantemente vedado aos Usuários, entre outras atitudes previstas
                  nestes Termos, manipular, direta ou indiretamente, os preços dos Serviços
                  anunciados.
                  {"\n"}
                  b. É proibido aos Anunciantes divulgar o mesmo anúncio, conteúdo, item ou
                  serviço em mais de uma categoria e/ou de forma repetida.A plataforma Bizora
                  se reserva o direito de excluir anúncios ou serviços repetidos, assim como
                  suspender ou excluir o cadastro do Anunciante responsável pela duplicidade.
                  {"\n"}
                  c. Os Usuários não poderão: (i) Obter, guardar, divulgar, comercializar e/ou
                  utilizar dados pessoais sobre outros Usuários para fins comerciais ou
                  ilícitos; (ii) Usar meios automáticos, incluindo spiders, robôs, crawlers,
                  ferramentas de captação de dados ou similares para baixar dados da plataforma
                  (exceto ferramentas de busca na Internet e arquivos públicos não comerciais);
                  (iii) Burlar, ou tentar burlar, de qualquer forma que seja, o sistema,
                  mecanismo e/ou a Plataforma Bizora; e (iv) incluir meios de contato como ,
                  e-mail, endereço e outras formas de comunicação nas ofertas.
                  {"\n\n"}
                  14. VIOLAÇÃO NO SISTEMA OU DA BASE DE DADOS
                  {"\n"}
                  a. É vedada a utilização de dispositivo, software ou outro recurso que possa
                  interferir nas atividades e nas operações de Plataforma, bem como nos
                  anúncios, nas descrições, nas contas ou em seus bancos de dados. Qualquer
                  intromissão, tentativa de, ou atividade que viole ou contrarie as leis de
                  direito de propriedade intelectual e as proibições estipuladas nestes Termos
                  tornará o responsável passível de sofrer os efeitos das ações legais
                  pertinentes, bem como das sanções aqui previstas, sendo ainda responsável por
                  indenizar a empresa Suprema Realce dona da plataforma Bizora ou seus Usuários
                  por eventuais danos causados.
                  {"\n\n"}
                  15. SANÇÕES
                  {"\n"}
                  a. Sem prejuízo de outras medidas, a plataforma Bizora poderá, a seu
                  exclusivo critério e sem necessidade de prévia anuência dos ou comunicação
                  aos Usuários, advertir, suspender ou cancelar, temporária ou permanentemente,
                  o cadastro ou os anúncios do Usuário, podendo aplicar sanção que impacte
                  negativamente em sua reputação, a qualquer tempo, iniciando as ações legais
                  cabíveis e suspendendo a prestação de seus serviços, se: (i) o Usuário não
                  cumprir qualquer dispositivo destes Termos e as demais políticas da
                  plataforma Bizora; (ii) descumprir com seus deveres de Usuário; (iii)
                  praticar atos delituosos ou criminais; (iv) não puder ser verificada a
                  identidade do Usuário, qualquer informação fornecida por ele esteja incorreta
                  ou se as informações prestadas levarem a crer que o cadastro seja falso ou de
                  pessoa diversa; (v)a plataforma Bizora entender que os anúncios ou qualquer
                  outra atitude do Usuário tenham causado algum dano a terceiros ou a
                  plataforma Bizora ou tenham a potencialidade de assim o fazer.
                  {"\n"}
                  b. Nos casos de suspensão, temporária ou permanente, do cadastro do
                  Anunciante, todos os anúncios ativos serão automaticamente cancelados.
                  {"\n"}
                  i. O Anunciante excluído ou suspenso por qualquer motivo perderá todo os
                  valores pago na Plataforma Bizora . No caso da suspensão, caso, ao final da
                  investigação do caso, a conta do Anunciante seja plenamente reestabelecida,o
                  valor será devolvido para a conta do Anunciante.
                  {"\n"}
                  ii. Em caso de suspensão permanente ou exclusão do Anunciante em razão de
                  comprovação ou suspeita de fraude contra a plataforma Bizora ou Contratantes,
                  a Plataforma Bizora não devolverá qualquer valor pago pelo Anunciante.
                  {"\n"}
                  c. A plataforma Bizora se reserva o direito de, a qualquer momento e a seu
                  exclusivo critério, solicitar o envio de documentação pessoal ou de qualquer
                  documento que comprove a veracidade das informações cadastrais.
                  {"\n"}
                  d. Em caso de requisição de documentos, quaisquer prazos determinados nestes
                  Termos só serão aplicáveis a partir da data de recebimento dos documentos
                  solicitados ao Anunciante pela a plataforma Bizora.
                  {"\n\n"}
                  16. RESPONSABILIDADES
                  {"\n"}
                  a. A plataforma Bizora não se responsabiliza por vícios ou defeitos técnicos
                  e/ou operacionais oriundos do sistema do Usuário ou de terceiros.
                  {"\n"}
                  b. A Plataforma Bizora não é responsável pela entrega dos serviços anunciados
                  pelos anunciantes na Plataforma.
                  {"\n"}
                  c. A plataforma Bizora tampouco se responsabiliza pela existência,
                  quantidade, qualidade, estado, integridade ou legitimidade dos Serviços
                  oferecidos ou contratados pelos Usuários, assim como pela capacidade para
                  contratar dos Usuários ou pela veracidade dos dados pessoais por eles
                  fornecidos.A plataforma Bizora, por não ser proprietária, depositante ou
                  detentora dos produtos oferecidos, não outorga garantia por vícios ocultos ou
                  aparentes nas negociações entre os Usuários. Cada Usuário conhece e aceita
                  ser o único responsável pelos Serviços que anuncia ou pelas ofertas que
                  realiza.
                  {"\n"}
                  d. A plataforma Bizora não será responsável por ressarcir seus Usuários por
                  quaisquer gastos com ligações telefônicas, pacotes de dados, SMS, mensagens,
                  emails, correspondência ou qualquer outro valor despendido pelo Usuário em
                  razão de contato com a plataforma Bizora ou quaisquer outros Usuário, por
                  qualquer motivo que o seja.
                  {"\n"}
                  e. A Plataforma Bizora não poderá ser responsabilizado pelo efetivo
                  cumprimento das obrigações assumidas pelos Usuários. Os Usuários reconhecem e
                  aceitam que, ao realizar negociações com outros Usuários, fazem-no por sua
                  conta e risco, reconhecendo a plataforma Bizora como mero fornecedor de
                  serviços de disponibilização de espaço virtual para anúncio dos Serviços
                  ofertados por terceiros.
                  {"\n"}
                  f. Em nenhum caso a plataforma Bizora será responsável pelo lucro cessante ou
                  por qualquer outro dano e/ou prejuízo que o Usuário possa sofrer devido às
                  negociações realizadas ou não realizadas por meio de Plataforma, decorrentes
                  da conduta de outros Usuários.
                  {"\n"}
                  g. Por se tratar de negociações realizadas por meio eletrônico entre dois
                  Usuários que não se conheciam previamente à negociação, a plataforma Bizora
                  recomenda que toda transação seja realizada com cautela e prudência.
                  {"\n"}
                  h. Caso um ou mais Usuários ou algum terceiro inicie qualquer tipo de
                  reclamação ou ação legal contra outro ou outros Usuários, todos e cada um dos
                  Usuários envolvidos nas reclamações ou ações eximem de toda responsabilidade
                  da plataforma Bizora e seus diretores, gerentes, empregados, agentes,
                  operários, representantes e procuradores.
                  {"\n"}
                  i. A plataforma Bizora se reserva o direito de auxiliar e cooperar com
                  qualquer autoridade judicial ou órgão governamental, podendo enviar
                  informações cadastrais ou negociais de seus Usuários, quando considerar que
                  seu auxílio ou cooperação sejam necessários para proteger seus Usuários,
                  funcionários, colaboradores, administradores, sócios ou qualquer pessoa que
                  possa ser prejudicada pela ação ou omissão combatida.
                  {"\n\n"}
                  17. ALCANCE DOS SERVIÇOS
                  {"\n"}
                  a. Estes Termos não geram nenhum contrato de sociedade, de mandato, de
                  franquia ou relação de trabalho entre plataforma Bizora e o Usuário. O
                  Usuário manifesta ciência de que a plataforma Bizora não é parte de nenhuma
                  transação realizada entre Usuários, nem possui controle algum sobre a
                  qualidade, a segurança ou a legalidade dos Serviços anunciados pelos
                  Usuários, sobre a veracidade ou a exatidão dos anúncios elaborados pelos
                  Usuários, e sobre a capacidade dos Usuários para negociar.
                  {"\n"}
                  b. A Plataforma Bizora,não pode assegurar o êxito de qualquer transação
                  realizada entre Usuários, tampouco verificar a identidade ou os dados
                  pessoais dos Usuários. A Bizora não garante a veracidade da publicação de
                  terceiros que apareça em sua Plataforma e não será responsável pela
                  correspondência ou por contratos que o Usuário realize com terceiros.
                  {"\n"}
                  i. A Plataforma Bizora poderá oferecer aos anunciantes um serviço de
                  conferência, para garantir a sua identidade e dados cadastrais. A Plataforma
                  Bizora poderá informar aos Contratantes quando esse serviço foi utilizado
                  pelo anunciante.
                  {"\n"}
                  ii. O anunciante que burlar o sistema de conferência a fim de receber
                  vantagens ilícitas será excluído da Plataforma e poderão ser tomadas medidas
                  judiciais cabíveis, especialmente de cunho criminal.
                  {"\n\n"}
                  18. PROBLEMAS DECORRENTES DO USO DO SISTEMA
                  {"\n"}
                  a. A empresa Suprema Realce dona da plataforma Bizora, não se responsabiliza
                  por qualquer dano, prejuízo ou perda sofridos pelo Usuário em razão de falhas
                  em sua conexão com a internet, com o seu provedor, no sistema, com o sistema
                  de SMS, com a linha telefônica ou no servidor utilizados pelo Usuário,
                  decorrentes de condutas de terceiros, caso fortuito ou força maior.
                  {"\n"}
                  b. A empresa Suprema Realce dona da plataforma Bizora, não é responsável pela
                  compatibilidade entre a sua Plataforma e hardwares de propriedade do Usuário.
                  O Usuário deverá manter o seu equipamento atualizado e não poderá
                  responsabilizar Bizora caso a Plataforma não seja acessível em equipamentos
                  antiquados.
                  {"\n"}
                  c. A empresa Suprema Realce dona da plataforma Bizora, também não será
                  responsável por qualquer vírus, trojan, malware, spyware ou qualquer software
                  que possa danificar, alterar as configurações ou infiltrar o equipamento do
                  Usuário em decorrência do acesso, da utilização ou da navegação na internet,
                  ou como consequência da transferência de dados, informações, arquivos,
                  imagens, textos ou áudio.
                  {"\n\n"}
                  19. PROPRIEDADE INTELECTUAL E LINKS
                  {"\n"}
                  a. O uso comercial da expressão "Bizora" como marca, nome empresarial ou nome
                  de domínio, bem como os logos, marcas, insígnias, conteúdo das telas
                  relativas aos serviços da Plataforma e o conjunto de programas, bancos de
                  dados, redes e arquivos que permitem que o Usuário acesse e use sua conta,
                  são propriedade da plataforma Bizora e estão protegidos pelas leis e pelos
                  tratados internacionais de direito autoral, de marcas, de patentes, de
                  modelos e de desenhos industriais. O uso indevido e a reprodução total ou
                  parcial dos referidos conteúdos são proibidos, salvo com autorização expressa
                  da plataforma Bizora.
                  {"\n\n"}
                  20. INDENIZAÇÃO
                  {"\n"}
                  a. O Usuário indenizará a empresa Suprema Realce dona da plataforma Bizora,
                  suas filiais, empresas controladas, controladores diretos ou indiretos,
                  diretores, administradores, colaboradores, representantes e empregados,
                  inclusive quanto a honorários advocatícios, por qualquer demanda promovida
                  por outros Usuários ou terceiros, decorrentes das atividades do primeiro na
                  Plataforma, de quaisquer descumprimentos, por aquele, dos Termos e das demais
                  políticas da plataforma Bizora ou, ainda, de qualquer violação, pelo Usuário,
                  de lei ou de direitos de terceiros.
                  {"\n\n"}
                  21. LEGISLAÇÃO APLICÁVEL E FORO DE ELEIÇÃO
                  {"\n"}
                  a. Todos os itens destes Termos são regidos pelas leis vigentes na República
                  Federativa do Brasil. Para todos os assuntos referentes à interpretação, ao
                  cumprimento ou a qualquer outro questionamento relacionado a estes Termos, as
                  partes concordam em se submeter ao Foro da Comarca de Criciúma/sc.
                  {"\n\n"}
                  22. SERVIÇOS E ANÚNCIOS E ORÇAMENTOS PROIBIDOS
                  {"\n"}
                  a. A plataforma Bizora é uma Plataforma de classificados online de Serviços,
                  estando proibida a veiculação de qualquer anúncio ou pedido de orçamento de
                  venda, aluguel, troca ou qualquer forma de transferência de posse ou
                  propriedade de qualquer bem móvel ou imóvel.
                  {"\n"}
                  b. Estão proibidas também a veiculação de anúncios de serviços ilegais de
                  acordo com a legislação vigente ou que possam ser considerados ofensivos a
                  terceiros.
                  {"\n"}
                  c. A plataforma Bizora excluirá, unilateralmente e sem qualquer comunicação
                  prévia, aquele Usuário que desrespeitar as regras contidas nesta seção.
                  {"\n"}
                  d. A plataforma Bizora não realiza uma curadoria prévia dos anúncios
                  veiculados na Plataforma.
                  {"\n"}
                  e. Qualquer Usuário ou pessoa física ou jurídica que se sentir ofendido por
                  qualquer anúncio veiculado na Plataforma poderá requisitar a plataforma
                  Bizora que exclua aquele anúncio de sua Plataforma, pelos seus canais de
                  atendimento.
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
