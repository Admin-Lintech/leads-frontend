import type { Skill } from "./skill";
import type { FreelancerType } from "./freelancerType";

export default interface User {
  id: string;
  email: string;
  name: string;
  profile_image_path?: string;
  address: string | null;
  city: string | null;
  complement: string | null;
  country: string | null;
  created_at: string;
  credits: number;
  district: string | null;
  document: string;
  email_verified_at: string | null;
  phone: string | null;
  postal_code: string | null;
  state: string | null;
  status: string; // 'ativo' ou 'inativo'
  updated_at: string;
  number: string | null;
  skills?: Skill[];
  freelancer_types?: FreelancerType[];
  latitude: number | null;
  longitude: number | null;
  whatsapp_verified: boolean;
  whatsapp_verified_at: string | null;
  whatsapp_verification_code?: string;
  whatsapp_verification_code_expires_at?: string;
}
