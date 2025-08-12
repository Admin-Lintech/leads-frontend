import type { Job } from "@/models/job";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

// Configurar dayjs para português brasileiro
dayjs.locale("pt-br");

/**
 * Formata uma data para o padrão brasileiro com horário
 * @param dateString - String da data a ser formatada
 * @returns String formatada: "Postado em DD/MM/YYYY às HH:mm"
 */
export const formatDate = (dateString: string): string => {
  return `Postado em ${dayjs(dateString).format("DD/MM/YYYY [às] HH:mm")}`;
};

/**
 * Formata uma data apenas para exibição (sem "Postado em")
 * @param dateString - String da data a ser formatada
 * @returns String formatada: "DD/MM/YYYY às HH:mm"
 */
export const formatDateOnly = (dateString: string): string => {
  return dayjs(dateString).format("DD/MM/YYYY [às] HH:mm");
};

/**
 * Formata a data atual para o padrão brasileiro com horário
 * @returns String formatada: "Postado em DD/MM/YYYY às HH:mm"
 */
export const formatCurrentDate = (): string => {
  return `Postado em ${dayjs().format("DD/MM/YYYY [às] HH:mm")}`;
};

export const formatConnectionDate = (project: Job) => {
  const dateField = (project as any).connected_at || project.created_at;
  const date = dayjs(dateField).locale("pt-br");
  return date.format("DD/MM/YYYY [às] HH:mm");
};
