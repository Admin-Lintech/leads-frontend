export type ComplaintStatus = 'pending' | 'resolved' | 'rejected';

export interface ComplaintFile {
  id: number;
  complaint_id: number;
  path: string;
  original_name: string;
  size: number;
  mime_type: string;
  disk: string;
  url: string;
  created_at: string;
  updated_at: string;
}

export interface Complaint {
  id: number;
  description: string;
  type: string;
  evidence_file_path?: string;
  status: ComplaintStatus;
  response?: string;
  files: ComplaintFile[];
  user_id: number;
  job_post_id?: number;
  target_user_id?: number;
  created_at: string;
  updated_at: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  job_post?: {
    id: number;
    title: string;
    description: string;
    deadline?: string;
    is_digital?: boolean;
    contact_email?: string;
    contact_phone?: string;
    user_id?: number;
    contact_name?: string;
    budget?: number;
    freelancer_type_id?: number;
    experiencie?: string;
    is_enterprise?: boolean;
    created_at?: string;
    updated_at?: string;
    files?: Array<{
      id: number;
      original_name: string;
      size: number;
      url: string;
    }>;
  };
  target_user?: {
    id: number;
    name: string;
    email: string;
  };
}

export interface ComplaintsResponse {
  data: Complaint[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface ComplaintFilters {
  status?: ComplaintStatus;
  target_user_name?: string;
  job_post_title?: string;
  order_by?: string;
  sort_by?: string;
  per_page?: number;
  page?: number;
}

export interface ComplaintUpdateData {
  status: ComplaintStatus;
  response?: string;
}
