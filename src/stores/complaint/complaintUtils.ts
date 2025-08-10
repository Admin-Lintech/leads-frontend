import type { CreateComplaintData, ComplaintType } from "./complaintInterfaces";

/**
 * Função utilitária para mapear dados do formulário do modal para o formato da API
 * Mantém compatibilidade com código existente
 */
export const mapReportModalDataToComplaintData = (formData: any): CreateComplaintData => {
  return {
    description: formData.description || "",
    complaint_type: formData.reportType || "",
    evidence_file: formData.evidenceFile || null,
    target_user_id: formData.targetUserId || undefined,
  };
};

/**
 * Lista dos tipos de denúncia disponíveis
 * Mantém compatibilidade com código existente
 */
export const getComplaintTypesStatic = (): ComplaintType[] => {
  return [
    { id: 1, name: "assedio", description: "Assédio" },
    { id: 2, name: "bullying", description: "Bullying" },
    { id: 3, name: "conteudo_inadequado", description: "Conteúdo inadequado" },
    { id: 4, name: "spam", description: "Spam" },
    { id: 5, name: "fraude", description: "Fraude" },
    { id: 6, name: "outros", description: "Outros" },
  ];
};
