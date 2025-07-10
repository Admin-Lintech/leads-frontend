import { AuthRoutes } from "../router/authRoutes";
import Header from '../components/layout/header/Header';
import Footer from '../components/layout/footer/Footer';
import Banner from '../components/pages/home/Banner';
import Services from '../components/pages/home/Services';
import Works from '../components/pages/home/Works';
import Freelancer from '../components/pages/home/Freelancer';
export default function Home() {
  return (
    <div>
      <Header></Header>
      <Banner></Banner>
      <Services></Services>
      <Works></Works>
      <Freelancer></Freelancer>
      <Footer></Footer>
    </div>
  );
}
