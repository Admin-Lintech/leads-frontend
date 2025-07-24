import Projects from "../../../components/dashboard/user/connections/Projects";
import DashboardLayout from "@/layouts/DashboardLayout";

export default function Connections() {
  return (
    <DashboardLayout>
      <h2 className="layoutTitle">Conexões</h2>
      <p className="layoutDesc">
        Aqui você pode acompanhar o status dos projetos que você publicou, visualizar os orçamentos
        recebidos e gerenciar suas interações com os profissionais.
      </p>
      <Projects></Projects>
      <Projects></Projects>
    </DashboardLayout>
  );
}
