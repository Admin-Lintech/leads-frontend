import type { Experience } from "@/interfaces/user/projects/types";
import type { FreelancerType } from "./freelancerType";
import type { Skill } from "./skill";
import type User from "./user";

export interface Job {
  id: number;
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  deadline: string;
  is_digital: boolean;
  is_enterprise: boolean;
  contact_email: string;
  contact_phone: string;
  user_id: number;
  contact_name: string;
  budget: string; // Valor monetário como string, ex: "1366.00"
  freelancer_type_id: number;
  freelancer_type: FreelancerType;
  selected_skills: Skill[];
  connected_at?: string;
  user?: Pick<User, 'id' | 'name' | 'state' | 'city' | 'district'>;
  // campo calculado nas querys do backend
  hasReporter?: number | boolean;
  experiencie: Experience
  has_connected?: number | boolean;
  has_reported?: number | boolean;
  connections_count?: number;
}
