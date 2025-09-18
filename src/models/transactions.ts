import type User from "./user";

export interface Transaction {
  id: string;
  transaction_id: string;
  user_id: string;
  amount: number;
  created_at: string;
  connections: number;
  payment_method: string;
  credits: number;
  user?: User;
}
