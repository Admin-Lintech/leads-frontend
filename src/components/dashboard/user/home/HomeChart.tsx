import styles from "./HomeChart.module.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { cidade: "Belém", leads: 10 },
  { cidade: "São Paulo", leads: 22 },
  { cidade: "Manaus", leads: 20 },
  { cidade: "Rio de Janeiro", leads: 24 },
];

const HomeChart = () => {
  const barColors = ["#D9E4F3", "#001A3D"]; // alternar essas

  return (
    <>
      <p className={styles.title}>Resumo rápido das suas atividades!</p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "var(--layout-dashboard-max-width)",
            border: "1px solid #dfe3e8",
            borderRadius: "10px",
            padding: "20px",
            backgroundColor: "#fff",
          }}
        >
          <h3 style={{ color: "#003366", marginBottom: "16px" }}>Resumo</h3>

          <div style={{ marginBottom: "20px" }}>
            <button style={buttonStyle(false)}>Físico/Remoto</button>
            <button style={buttonStyle(true)}>Cidade</button>
            <button style={buttonStyle(false)}>Leads do mês</button>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="cidade" stroke="#003366" />
              <YAxis stroke="#003366" />
              <Tooltip />
              <Bar dataKey="leads" radius={[5, 5, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={barColors[index % 2]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
};

const buttonStyle = (active) => ({
  backgroundColor: active ? "#001f4d" : "#f0f4f8",
  color: active ? "#fff" : "#001f4d",
  border: "none",
  padding: "8px 16px",
  marginRight: "8px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: 500,
});

export default HomeChart;
