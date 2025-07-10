import { AuthRoutes } from "../router/authRoutes";
import Header from '../components/layout/Header';
import Banner from '../components/pages/home/Banner';
export default function Home() {
  return (
    <div>
      <Header></Header>
      <Banner></Banner>

      <div   style={{ height: "2000px" }}>

      </div>
    </div>
  );
}
