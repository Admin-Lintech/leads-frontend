import z from "zod";

export const createProjectSchema = z.object({
  title: z.string().min(1, "Título é obrigatório").max(255, "Título muito longo"),
  freelancerTypeId: z.number().min(1, "Categoria é obrigatória"),
  description: z.string().min(20, "Descrição deve ter pelo menos 20 caracteres").max(100, "Descrição não pode exceder 100 caracteres"),
  skills: z.array(z.number()).min(2, "Adicione pelo menos 2 habilidades"),
  deadline: z.enum(["asap", "15-days", "month", "flexible"], {
    required_error: "Selecione um prazo",
  }),
  budget: z.number().min(0.01, "Orçamento é obrigatório e deve ser maior que zero"),
  fullName: z.string().min(1, "Nome completo é obrigatório").max(255, "Nome muito longo"),
  email: z.string().email("Email inválido").max(255, "Email muito longo"),
  experiencie: z.enum(["assistant", "junior", "mid", "senior", "all"], {
    required_error: "Selecione o nível de experiência",
  }),
  phone: z.string().min(1, "Telefone é obrigatório").max(20, "Telefone muito longo"),
  serviceType: z.enum(["local", "remote"], {
    required_error: "Selecione o tipo de serviço",
  }),
  targetType: z.enum(["person", "enterprise"], {
    required_error: "Selecione para quem é o serviço",
  }),
  files: z.array(z.any()).optional(),
});