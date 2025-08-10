export interface IProjectFilters {
  keywords: string;
  locations: string[];
  categories: number[];
  projectTypes: string[];
  experienceLevels: string[];
  sortBy: "created_at" | "title" | "budget";
  orderBy: "asc" | "desc";
}
