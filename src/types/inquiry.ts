export type { ConsultationInput, ContactInput } from "@/lib/validation/inquiry";

export interface SubmissionResult {
  ok: boolean;
  /** "demo" means nothing left the browser. */
  mode: "demo" | "live";
  message: string;
}
