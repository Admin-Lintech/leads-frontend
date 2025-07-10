import { AuthRoutes } from "../router/authRoutes";
import Header from '../components/layout/Header';
import Banner from '../components/pages/home/Banner';
import Services from '../components/pages/home/Services';
export default function Home() {
  return (
    <div>
      <Header></Header>
      <Banner></Banner>
      <Services></Services>
    
      <div   style={{ height: "2000px" }}>

      </div>
    </div>
  );
}
