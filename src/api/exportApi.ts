import apiClient from "@/api/api";

export interface ExportTransactionHistoryParams {
  limit?: number;
  month?: number;
  year?: number;
  search?: string;
  status?: string;
  payment_method?: string;
  date_from?: string;
  date_to?: string;
}

export const exportAdminTransactions = async (params: ExportTransactionHistoryParams): Promise<void> => {
  try {
    const response = await apiClient.get("/admin/transactions/export", {
      params: params,
      responseType: "blob",
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    const filename = `transacoes_admin_${new Date().toISOString().split('T')[0]}.xlsx`;
    link.setAttribute("download", filename);
    
    document.body.appendChild(link);
    link.click();
    
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Erro ao exportar transações:", error);
    throw new Error("Falha ao exportar o arquivo. Tente novamente.");
  }
};