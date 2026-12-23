import type { ConsultationInput, ContactInput, SubmissionResult } from "@/types/inquiry";

export interface InquiryService {
  submitConsultation(input: ConsultationInput): Promise<SubmissionResult>;
  submitContact(input: ContactInput): Promise<SubmissionResult>;
}

/** Frontend-only stand-in: waits briefly and sends or stores nothing. */
async function demoSubmit(): Promise<SubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return {
    ok: true,
    mode: "demo",
    message: "Your details passed validation. This is a demo, so nothing was sent or saved.",
  };
}

export const inquiryService: InquiryService = {
  submitConsultation: demoSubmit,
  submitContact: demoSubmit,
};
