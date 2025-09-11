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
}
