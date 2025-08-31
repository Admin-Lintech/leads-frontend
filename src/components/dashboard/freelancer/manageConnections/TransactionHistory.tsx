import { Grid, MenuItem, Select, Typography, CircularProgress, Box } from "@mui/material";
import { Fragment, useEffect, useState } from "react";
import { useAppSelector } from "@/stores";
import dayjs from "dayjs";
import type { CustomPalette } from "@/theme/palette";
import { usePagination } from "@/hooks/usePagination";
import { fetchTransactionHistory } from "@/stores/freelancer/connections/myConnections/myConnectionsActions";
import type { Transaction } from "@/models/transactions";
import CustomPagination from "@/components/common/CustomPagination";

export default function TransactionHistory() {
  const user = useAppSelector((state) => state.auth.user);
  const now = dayjs();

  const [period, setPeriod] = useState("todos");

  const options: { value: string; label: string }[] = [];

  const startOfYear = now.startOf("year");
  let start = now.startOf("month");

  options.push({
    value: start.format("YYYY-MM-DD"),
    label: start.format("MMMM").charAt(0).toUpperCase() + start.format("MMMM").slice(1),
  });

  while (start.isAfter(startOfYear) && start.isAfter(user?.created_at)) {
    start = start.subtract(1, "month");
    options.push({
      value: start.format("YYYY-MM-DD"),
      label: start.format("MMMM").charAt(0).toUpperCase() + start.format("MMMM").slice(1),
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

  const {
    pageData: transactions,
    isLoading: historyLoading,
    updateFilters,
    page,
    totalPages,
    nextPage,
    previousPage,
    setPage,
  } = usePagination({
    fetchData: fetchTransactionHistory,
    key: "transactionHistory",
    limit: 5,
  });

  const timestamps = (transactions as Transaction[]).reduce(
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

  useEffect(() => {
    console.log("totalPages:", totalPages, "page:", page);
    if (period == "todos") {
      updateFilters({});
      return;
    }

    if (!Number.isNaN(+period) && +period == dayjs().year()) {
      updateFilters({
        year: +period,
      });
      return;
    }

    const month = dayjs(period.toLowerCase()).month() + 1;

    updateFilters({
      month,
    });
  }, [period]);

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
        {historyLoading && transactions.length === 0 && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress size={40} />
          </Box>
        )}

        {!historyLoading && transactions.length === 0 && (
          <Typography variant="body1" sx={{ color: "text.secondary", textAlign: "center" }}>
            Nenhuma transação encontrada.
          </Typography>
        )}

        {timestamps.map((group) => (
          <Fragment key={group.timestamp}>
            <Typography
              sx={{ fontWeight: "bold", mb: 0.6, color: "primary.main", fontSize: "1.25rem" }}
            >
              <strong>{group.timestamp}</strong>
            </Typography>
            {group.transactions.map((transaction) => (
              <Grid
                sx={{
                  borderBottom: (theme) =>
                    `1px solid ${(theme.palette as CustomPalette).blue[400]}`,
                  mb: 1,
                  py: 1,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
                key={transaction.id}
              >
                <Grid>
                  <Typography sx={{ fontWeight: "bold", color: "primary.main" }}>
                    {transaction.credits} conexões
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: (theme) => (theme.palette as CustomPalette).blue.placeholder,
                    }}
                  >
                    {transaction.payment_method === "credit_card" ? "Cartão de Crédito" : "Pix"}
                  </Typography>
                </Grid>
                <Typography
                  sx={{
                    color: "secondary.main",
                    fontWeight: "bold",
                  }}
                >
                  {(transaction.amount / 100).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </Typography>
              </Grid>
            ))}
          </Fragment>
        ))}

        {totalPages >= 1 && transactions.length > 0 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <CustomPagination
              currentPage={page}
              totalPages={totalPages}
              nextPage={nextPage}
              previousPage={previousPage}
              setPage={setPage}
              disabled={historyLoading}
            />
          </Box>
        )}
      </Grid>
    </>
  );
}
