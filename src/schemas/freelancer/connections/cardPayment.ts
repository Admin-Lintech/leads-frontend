import { z } from "zod";

export const cardSchema = z.object({
  cardType: z.enum(["credit", "debit"], {
    required_error: "Selecione o tipo do cartão",
  }),
  holderName: z.string().min(4, "Nome deve ser corretamente preenchido"),
  cardNumber: z
    .string()
    .min(16, "Número do cartão deve ter 16 dígitos")
    .regex(/^[\d\s]+$/, "Apenas números são permitidos"),
  cvv: z
    .string()
    .min(3, "CVV deve ter pelo menos 3 dígitos")
    .max(4, "CVV deve ter no máximo 4 dígitos")
    .regex(/^\d+$/, "CVV deve conter apenas números"),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{4}$/, "Data inválida"),
  installments: z.string().min(1, "Selecione o número de parcelas"),
  holderDocument: z.string().min(11, "Documento do titular deve ter pelo menos 11 dígitos"),
});

export type CardFormData = z.infer<typeof cardSchema>;
