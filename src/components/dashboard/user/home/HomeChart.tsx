import { useState } from "react";
import { Box, Typography, Paper, Button, ButtonGroup, Container } from "@mui/material";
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
  const [activeFilter, setActiveFilter] = useState<string>("cidade");
  const barColors = ["#D9E4F3", "#001A3D"];

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 10 }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{
          color: "var(--layout-base-color-dark)",
          fontWeight: 200,
          mb: 3,
          textAlign: "center",
        }}
      >
        Resumo rápido das suas atividades!
      </Typography>

      <Paper
        elevation={1}
        sx={{
          p: 3,
          border: "1px solid #dfe3e8",
          borderRadius: 2,
        }}
      >
        <Typography
          variant="h6"
          component="h3"
          sx={{
            color: "#003366",
            mb: 2,
          }}
        >
          Resumo
        </Typography>

        <Box sx={{ mb: 3 }}>
          <ButtonGroup variant="outlined" size="medium">
            <Button
              variant={activeFilter === "fisico" ? "contained" : "outlined"}
              onClick={() => handleFilterChange("fisico")}
              sx={{
                backgroundColor: activeFilter === "fisico" ? "#001f4d" : "#f0f4f8",
                color: activeFilter === "fisico" ? "#fff" : "#001f4d",
                borderColor: "#001f4d",
                "&:hover": {
                  backgroundColor: activeFilter === "fisico" ? "#001f4d" : "#e8f0fe",
                },
              }}
            >
              Físico/Remoto
            </Button>
            <Button
              variant={activeFilter === "cidade" ? "contained" : "outlined"}
              onClick={() => handleFilterChange("cidade")}
              sx={{
                backgroundColor: activeFilter === "cidade" ? "#001f4d" : "#f0f4f8",
                color: activeFilter === "cidade" ? "#fff" : "#001f4d",
                borderColor: "#001f4d",
                "&:hover": {
                  backgroundColor: activeFilter === "cidade" ? "#001f4d" : "#e8f0fe",
                },
              }}
            >
              Cidade
            </Button>
            <Button
              variant={activeFilter === "leads" ? "contained" : "outlined"}
              onClick={() => handleFilterChange("leads")}
              sx={{
                backgroundColor: activeFilter === "leads" ? "#001f4d" : "#f0f4f8",
                color: activeFilter === "leads" ? "#fff" : "#001f4d",
                borderColor: "#001f4d",
                "&:hover": {
                  backgroundColor: activeFilter === "leads" ? "#001f4d" : "#e8f0fe",
                },
              }}
            >
              Leads do mês
            </Button>
          </ButtonGroup>
        </Box>

        <Box sx={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="cidade" stroke="#003366" />
              <YAxis stroke="#003366" />
              <Tooltip />
              <Bar dataKey="leads" radius={[5, 5, 0, 0]}>
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={barColors[index % 2]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Paper>
    </Container>
  );
};

export default HomeChart;
