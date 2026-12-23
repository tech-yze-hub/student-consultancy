import type { Intake, Seo, StudyLevel } from "./common";

export interface University {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  logo: string;
  coverImage: string;
  city: string;
  country: string;
  establishedYear: number;
  website: string;
  /** Leave empty until verified against an official source. */
  accreditations: string[];
  studyLevels: StudyLevel[];
  admissionRequirements: string[];
  languageRequirements: string[];
  facilities: string[];
  accommodation: string;
  availableIntakes: Intake[];
  gallery: string[];
  featured: boolean;
  seo: Seo;
}

export interface UniversitySummary extends University {
  startingTuition: number;
  courseCount: number;
  categories: string[];
}
