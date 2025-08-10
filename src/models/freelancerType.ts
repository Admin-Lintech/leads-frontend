import type { Skill } from "./skill";

export interface FreelancerType {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  skills: Skill[];
}
