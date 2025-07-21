import { AuthRoutes } from "../../../router/authRoutes";
import Header from '../../../components/layout/header/Header';
import PerfilImage from '../../../components/pages/dashboard/user/home/PerfilImage';
import Footer from '../../../components/layout/footer/Footer';
import DadosPessoais from '../../../components/pages/dashboard/user/home/DadosPessoais';
import Servicos from '../../../components/pages/dashboard/user/home/Servicos';
import ActButtons from '../../../components/pages/dashboard/user/home/ActButtons';
import NewOpportunities from '../../../components/pages/dashboard/user/home/NewOpportunities';
import PerfilDesemp from '../../../components/pages/dashboard/user/home/PerfilDesemp';
import Grafico from '../../../components/pages/dashboard/user/home/Grafico';
export default function Home() {
  return (
    <div>
      <Header isLoggedIn={true}></Header>
      <PerfilImage></PerfilImage>
      <NewOpportunities></NewOpportunities>
      <PerfilDesemp></PerfilDesemp>
      <Grafico></Grafico>
      <Footer></Footer>
    </div>
  );
}
