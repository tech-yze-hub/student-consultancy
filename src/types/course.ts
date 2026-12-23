import type { Intake, Seo, StudyLevel } from "./common";
import type { FeeStructure, Scholarship } from "./fees";
import type { University } from "./university";

export interface Course {
  id: string;
  slug: string;
  universityId: string;
  title: string;
  category: string;
  studyLevel: StudyLevel;
  duration: number;
  durationUnit: "months" | "years";
  studyMode: "Full-time" | "Part-time";
  language: string;
  description: string;
  learningOutcomes: string[];
  modules: string[];
  admissionRequirements: string[];
  languageRequirements: string[];
  requiredDocuments: string[];
  intakes: Intake[];
  applicationDeadlines: { intake: Intake; note: string }[];
  fees: FeeStructure;
  scholarships: Scholarship[];
  careerOpportunities: string[];
  featured: boolean;
  seo: Seo;
}

export interface CourseWithUniversity extends Course {
  university: University;
}
