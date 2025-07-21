import { useEffect } from "react";
import Projects from "../../../components/dashboard/user/connections/Projects";
import DashboardLayout from "@/layouts/DashboardLayout";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";

export default function Connections() {
  const { goToConnections, resetHeader } = useHeaderTabs();

  useEffect(() => {
    goToConnections();

    return () => {
      resetHeader();
    };
  }, []);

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
