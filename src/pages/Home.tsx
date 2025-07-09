import { AuthRoutes } from "../router/authRoutes";
import Header from '../components/layout/Header';
export default function Home() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href={AuthRoutes.LOGIN}>Login</a>
          </li>
        </ul>
      </nav>
      <Header></Header>
    </div>
  );
}
