import { z } from "zod";
import { validateDocument } from "@/utils/document-validation";

export const passwordRequirements = [
  {
    label: "Mínimo de 8 caracteres",
    test: (value: string) => value.length >= 8,
  },
  {
    label: "Pelo menos uma letra minúscula (a-z)",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    label: "Pelo menos uma letra maiúscula (A-Z)",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    label: "Pelo menos um número",
    test: (value: string) => /\d/.test(value),
  },
  {
    label: "Pelo menos um símbolo",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
];

export const registerSchema = z
  .object({
    personType: z.enum(["fisica", "juridica"], {
      required_error: "Selecione o tipo de pessoa",
    }),
    document: z.string().min(1, "Documento é obrigatório"),
    fullName: z.string().min(3, "Nome completo é obrigatório"),
    email: z.string().email("Email inválido").min(1, "Email é obrigatório"),
    password: z
      .string()
      .min(8, "A senha deve ter pelo menos 8 caracteres")
      .refine((val) => /[A-Z]/.test(val), {
        message: "A senha deve ter ao menos uma letra maiúscula",
      })
      .refine((val) => /[a-z]/.test(val), {
        message: "A senha deve ter ao menos uma letra minúscula",
      })
      .refine((val) => /\d/.test(val), { message: "A senha deve ter ao menos um número" })
      .refine((val) => /[^A-Za-z0-9]/.test(val), {
        message: "A senha deve ter ao menos um símbolo",
      }),
    confirmPassword: z.string().min(8, "A confirmação de senha é obrigatória"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  })
  .refine(
    (data) => {
      return validateDocument(data.document, data.personType);
    },
    {
      message: "Documento inválido. Verifique os dígitos informados.",
      path: ["document"],
    }
  );

export type RegisterFormData = z.infer<typeof registerSchema>;
