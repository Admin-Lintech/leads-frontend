import type { Experience } from "@/interfaces/user/projects/types";
import type { FreelancerType } from "./freelancerType";
import type { Skill } from "./skill";

// Interface para o job retornado nas listagens e detalhes
export interface Job {
  id: number;
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  deadline: string; // Formato de data do backend, ex: "1990-10-12"
  is_digital: boolean;
  contact_email: string;
  contact_phone: string;
  user_id: number;
  contact_name: string;
  budget: string; // Valor monetário como string, ex: "1366.00"
  freelancer_type_id: number;
  freelancer_type: FreelancerType;
  selected_skills: Skill[];
  experiencie: Experience
}
