export interface Skill {
  id: number;
  name: string;
  slug: string;
  freelancer_type_id: number;
  created_at: string;
  updated_at: string;
}

export interface FreelancerType {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  skills?: Skill[];
}

export interface FreelancerTypeState {
  freelancerTypes: FreelancerType[];
  loading: boolean;
  error: string | null;
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface CreateFreelancerTypeData {
  name: string;
  skills?: string[];
}

export interface UpdateFreelancerTypeData {
  id: number;
  name: string;
  skills?: string[];
}

export interface CreateSkillData {
  name: string;
}

export interface UpdateSkillData {
  id: number;
  name: string;
}

export interface FreelancerTypePaginatedResponse {
  data: FreelancerType[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}