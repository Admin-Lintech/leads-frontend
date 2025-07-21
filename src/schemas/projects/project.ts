import z from "zod";

export const createProjectSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  category: z.string().min(1, "Categoria é obrigatória"),
  description: z.string().min(20, "Descrição deve ter pelo menos 20 caracteres"),
  skills: z.array(z.string()).min(1, "Adicione pelo menos uma habilidade"),
  deadline: z.enum(["asap", "15-days", "month", "flexible"], {
    required_error: "Selecione um prazo",
  }),
  fullName: z.string().min(1, "Nome completo é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(1, "Telefone é obrigatório"),
  serviceType: z.enum(["local", "remote"], {
    required_error: "Selecione o tipo de serviço",
  }),
  files: z.array(z.any()).optional(),
});