import { Grid, MenuItem, Select, Typography } from "@mui/material";
import { useState } from "react";
import { useAppSelector } from "@/stores";
import dayjs from "dayjs";
import type { CustomPalette } from "@/theme/palette";

const transactions = [
  {
    id: "1",
    user_id: "123",
    amount: 100,
    created_at: "2025-07-25",
    connections: 10,
    payment_method: "Cartão com final 1234",
  },
  {
    id: "2",
    user_id: "123",
    amount: 200,
    created_at: "2025-07-23",
    connections: 20,
    payment_method: "Cartão com final 5678",
  },
];

export default function TransactionHistory() {
  const user = useAppSelector((state) => state.auth.user);
  const now = dayjs();

  const [period, setPeriod] = useState("todos");

  const options: { value: string; label: string }[] = [];

  const startOfYear = now.startOf("year");
  let start = now.startOf("month");

  options.push({
    value: start.format("YYYY-MM-DD"),
    label: start.format("MMMM"),
  });

  while (start.isAfter(startOfYear) && start.isAfter(user?.created_at)) {
    start = start.subtract(1, "month");
    options.push({
      value: start.format("YYYY-MM-DD"),
      label: start.format("MMMM"),
    });
  }

  if (dayjs(user?.created_at).isBefore(startOfYear)) {
    start = start.month(11);

    while (start.isAfter(user?.created_at)) {
      options.push({
        value: start.format("YYYY-MM-DD"),
        label: start.format("YYYY"),
      });
      start = start.subtract(1, "year");
    }
  }

  const timestamps = transactions.reduce(
    (acc, transaction) => {
      const date = dayjs(transaction.created_at);
      const dateKey = date.format("YYYY-MM-DD");

      const timestamp = `${date.format("DD")} de ${
        date.format("MMM").charAt(0).toUpperCase() + date.format("MMM").slice(1)
      } ${date.isBefore(startOfYear) ? `de ${date.format("YYYY")}` : ""}`;

      // Procurar se já existe um grupo para esta data
      const existingGroup = acc.find((group) => group.dateKey === dateKey);

      if (existingGroup) {
        // Adicionar transação ao grupo existente
        existingGroup.transactions.push(transaction);
      } else {
        // Criar novo grupo para esta data
        acc.push({
          dateKey,
          timestamp,
          day: date,
          transactions: [transaction],
        });
      }

      return acc;
    },
    [] as Array<{
      dateKey: string;
      timestamp: string;
      day: dayjs.Dayjs;
      transactions: typeof transactions;
    }>
  );

  return (
    <>
      <Grid
        size={12}
        sx={{ mb: 4, display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "primary.main" }}>
          Histórico de compras
        </Typography>

        <Grid display="flex" alignItems="center" gap={2}>
          <Typography variant="body1" sx={{ ml: 2, color: "text.primary", fontWeight: "bold" }}>
            Filtrar por
          </Typography>
          <Select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            sx={{
              borderRadius: "8px",
              color: "primary.main",
              "& .MuiSelect-select": { py: 1 },
            }}
          >
            <MenuItem value="todos" selected>
              Todas
            </MenuItem>
            {options.map((option) => (
              <MenuItem
                key={option.value}
                value={option.value}
                sx={{
                  textTransform: "capitalize",
                }}
              >
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </Grid>
      </Grid>

      <Grid size={12}>
        {timestamps.map((group) => (
          <>
            <Typography sx={{ fontWeight: "bold", mb: 0.5, color: "primary.main" }}>
              <strong>{group.timestamp}</strong>
            </Typography>
            {group.transactions.map((transaction) => (
              <Grid
                sx={{
                  borderBottom: (theme) =>
                    `1px solid ${(theme.palette as CustomPalette).blue[400]}`,
                  mb: 2,
                  py: 1,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
                key={transaction.id}
              >
                <Grid>
                  <Typography sx={{ fontWeight: "bold", color: "primary.main" }}>
                    {transaction.connections} conexões
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: (theme) => (theme.palette as CustomPalette).blue.placeholder,
                    }}
                  >
                    {transaction.payment_method}
                  </Typography>
                </Grid>
                <Typography
                  sx={{
                    color: "secondary.main",
                    fontWeight: "bold",
                  }}
                >
                  {transaction.amount.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </Typography>
              </Grid>
            ))}
          </>
        ))}
      </Grid>
    </>
  );
}
