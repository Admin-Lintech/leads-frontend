import type { Complaint } from "@/models/complaint";

export interface ComplaintType {
  id: number;
  name: string;
  description?: string;
}

export interface CreateComplaintData {
  description: string;
  complaint_type: string; // Tipo da denúncia (assedio, bullying, etc.)
  evidence_file?: File | null; // Arquivo de evidência opcional
  target_user_id?: number; // ID do usuário denunciado (opcional)
}

export interface CreateComplaintRequest {
  jobPostId: string | number;
  complaintData: CreateComplaintData;
}

export interface CreateComplaintResponse {
  id: number;
  description: string;
  complaint_type: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ComplaintState {
  complaints: Complaint[];
  complaintTypes: ComplaintType[];
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
}
