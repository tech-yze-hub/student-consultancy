export type StudyLevel = "Foundation" | "Diploma" | "Undergraduate" | "Postgraduate" | "Doctoral";
export type Intake = "February" | "June" | "September";
export type CurrencyCode = "EUR" | "BDT";

export interface Seo {
  title: string;
  description: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageCount: number;
}
