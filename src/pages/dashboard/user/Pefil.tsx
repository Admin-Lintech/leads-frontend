import { AuthRoutes } from "../../../router/authRoutes";
import Header from '../../../components/layout/header/Header';
import PerfilImage from '../../../components/pages/dashboard/user/perfil/PerfilImage';
import Footer from '../../../components/layout/footer/Footer';
import DadosPessoais from '../../../components/pages/dashboard/user/perfil/DadosPessoais';
import Servicos from '../../../components/pages/dashboard/user/perfil/Servicos';
import ActButtons from '../../../components/pages/dashboard/user/perfil/ActButtons';
export default function Home() {
  return (
    <div>
      <Header isLoggedIn={true}></Header>
      <PerfilImage></PerfilImage>
      <DadosPessoais></DadosPessoais>
      <Servicos></Servicos>
      <ActButtons></ActButtons>
      <Footer></Footer>
    </div>
  );
}
