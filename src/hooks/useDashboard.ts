import { useState, useEffect } from "react";
import apiClient from "../api/api";

interface DashboardStats {
  total_users: number;
  pending_complaints: number;
  total_revenue: number;
  active_projects: number;
}

interface ChartData {
  period: number;
  value: number;
}

interface UseDashboardReturn {
  stats: DashboardStats | null;
  chartData: ChartData[];
  loading: boolean;
  error: string | null;
  fetchStats: () => Promise<void>;
  fetchChartData: (period?: "daily" | "monthly" | "yearly", year?: number) => Promise<void>;
}

export const useDashboard = (): UseDashboardReturn => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get("/admin/dashboard/stats");
      setStats(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar estatísticas");
    } finally {
      setLoading(false);
    }
  };

  const fetchChartData = async (period: "daily" | "monthly" | "yearly" = "monthly", year?: number) => {
    try {
      setLoading(true);
      setError(null);
      const params: any = { period };
      if (year) params.year = year;
      
      const response = await apiClient.get("/admin/dashboard/connections-chart", { params });
      setChartData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar dados do gráfico");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchChartData();
  }, []);

  return {
    stats,
    chartData,
    loading,
    error,
    fetchStats,
    fetchChartData,
  };
};
