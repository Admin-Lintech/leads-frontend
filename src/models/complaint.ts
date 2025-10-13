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
  status: string;
  response?: string;
  user_id: number;
  job_post_id?: number;
  target_user_id?: number;
  created_at: string;
  updated_at: string;
  files?: ComplaintFile[];
  user?: {
    id: number;
    name: string;
    email: string;
  };
  job_post?: {
    id: number;
    title: string;
    description?: string;
    created_at?: string;
  };
  target_user?: {
    id: number;
    name: string;
    email: string;
  };
}