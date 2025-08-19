export const formatBudget = (budget: string | number) => {
    const numericBudget = typeof budget === "string" ? parseFloat(budget) : budget;
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(numericBudget);
  };