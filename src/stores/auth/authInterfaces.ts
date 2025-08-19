export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  document: string;
}

export interface UpdateProfileData {
  name: string;
  email: string;
  phone?: string;
  document?: string;
  postal_code?: string;
  address?: string;
  number?: string;
  complement?: string;
  city?: string;
  state?: string;
  country?: string;
  skill_ids?: number[];
  freelancer_type_ids?: number[];
}
