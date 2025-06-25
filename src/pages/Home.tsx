import { AuthRoutes } from "../router/authRoutes";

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
      <h1>Welcome to the Home Page</h1>
      <p>This is a simple home page component.</p>
    </div>
  );
}
