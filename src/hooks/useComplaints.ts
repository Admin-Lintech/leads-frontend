import { useState } from "react";
import apiClient from "../api/api";
import type { Complaint, ComplaintsResponse, ComplaintFilters, ComplaintUpdateData } from "../types/complaint";

export const useComplaints = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    per_page: 15,
    total: 0,
  });

  const fetchComplaints = async (filters: ComplaintFilters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get("/complaints", { params: filters });
      const data: ComplaintsResponse = response.data;
      
      setComplaints(data.data);
      setPagination({
        current_page: data.current_page,
        last_page: data.last_page,
        per_page: data.per_page,
        total: data.total,
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar denúncias");
    } finally {
      setLoading(false);
    }
  };

  const getComplaint = async (id: number): Promise<Complaint> => {
    try {
      const response = await apiClient.get(`/complaints/${id}`);
      return response.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "Erro ao carregar denúncia");
    }
  };

  const updateComplaint = async (id: number, complaintData: ComplaintUpdateData) => {
    try {
      const response = await apiClient.put(`/complaints/${id}`, complaintData);
      // Atualizar a denúncia na lista local
      setComplaints(prev => 
        prev.map(complaint => 
          complaint.id === id ? { ...complaint, ...complaintData } : complaint
        )
      );
      return response.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "Erro ao atualizar denúncia");
    }
  };

  return {
    complaints,
    loading,
    error,
    pagination,
    fetchComplaints,
    getComplaint,
    updateComplaint,
  };
};
