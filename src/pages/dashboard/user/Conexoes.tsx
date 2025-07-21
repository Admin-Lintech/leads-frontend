import { AuthRoutes } from "../../../router/authRoutes";
import Header from '../../../components/layout/header/Header';
import Footer from '../../../components/layout/footer/Footer';
import Projects from '../../../components/pages/dashboard/user/conexoes/Projects';

export default function Conexoes() {
  return (
    <div>
      <Header isLoggedIn={true}></Header>
      <h2 className='layoutTitle'>Conexões</h2>
      <p className="layoutDesc">Aqui você pode acompanhar o status dos projetos que você publicou, visualizar os orçamentos recebidos e gerenciar suas interações com os profissionais.</p>
      <Projects></Projects>
      <Projects></Projects>
      <Footer></Footer>
    </div>
  );
}
