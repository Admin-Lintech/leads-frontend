export interface User {
  id: number;
  name: string;
  email: string;
  status: string;
  created_at: string;
  updated_at: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  district?: string;
  phone?: string;
  document?: string;
  credits?: number;
}

export interface UsersResponse {
  data: User[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface UserFilters {
  search?: string;
  date_from?: string;
  date_to?: string;
  location?: string;
  has_posted?: boolean;
  has_traded?: boolean;
  order_by?: string;
  sort_by?: string;
  per_page?: number;
  page?: number;
  deleted_filter?: string;
}

export interface JobPost {
  id: number;
  title: string;
  description: string;
  budget?: number;
  status: string;
  is_digital: boolean;
  freelancer_type_id?: number;
  user_id: number;
  created_at: string;
  updated_at: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  freelancerType?: {
    id: number;
    name: string;
  };
}

export interface JobsResponse {
  data: JobPost[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface JobFilters {
  search?: string;
  creator_name?: string;
  status?: string;
  is_digital?: boolean;
  freelancer_type_id?: number;
  experience?: string;
  budget_min?: number;
  budget_max?: number;
  date_from?: string;
  date_to?: string;
  order_by?: string;
  sort_by?: string;
  per_page?: number;
  page?: number;
}
