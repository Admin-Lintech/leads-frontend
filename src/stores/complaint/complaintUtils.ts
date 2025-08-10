import type { CreateComplaintData, ComplaintType } from "./complaintInterfaces";

/**
 * Mapeamento dos tipos de denúncia do frontend para o backend
 */
const COMPLAINT_TYPE_MAPPING: { [key: string]: string } = {
  "Assédio ou Bullying": "assedio",
  "Comportamento Ilegal": "outros",
  "Conteúdo SPAM / Fraude": "spam",
  "Discurso de ódio": "outros",
  "Informação Falsa / Desinformação": "outros",
  "Propriedade Intelectual": "outros",
  "Outro:": "outros",
};

/**
 * Função utilitária para mapear dados do formulário do modal para o formato da API
 * Mantém compatibilidade com código existente
 */
export const mapReportModalDataToComplaintData = (formData: any): CreateComplaintData => {
  // Mapear o tipo de denúncia do frontend para o formato do backend
  const mappedComplaintType = COMPLAINT_TYPE_MAPPING[formData.reportType] || "outros";
  
  return {
    description: formData.description || "",
    type: mappedComplaintType,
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
