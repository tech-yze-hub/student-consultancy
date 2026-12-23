import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(2, "Enter your full name.")
  .max(80, "Use 80 characters or fewer.");
const email = z
  .string()
  .trim()
  .pipe(z.email("Enter a valid email address, like name@example.com."));
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s-]{7,20}$/, "Enter a phone number using digits, for example +880 1700 000000.");

export const contactSchema = z.object({
  fullName: name,
  email,
  message: z.string().trim().min(10, "Write at least 10 characters.").max(1000),
  consent: z.boolean().refine((v) => v, "Tick the box so we are allowed to contact you."),
});

export const consultationSchema = z.object({
  fullName: name,
  email,
  phone,
  qualification: z.string().min(1, "Choose your latest qualification."),
  university: z.string(),
  course: z.string(),
  studyLevel: z.string().min(1, "Choose a study level."),
  intake: z.string().min(1, "Choose a preferred intake."),
  budget: z.string(),
  message: z.string().trim().max(1000, "Use 1,000 characters or fewer."),
  consent: z.boolean().refine((v) => v, "Tick the box so we are allowed to contact you."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ConsultationInput = z.infer<typeof consultationSchema>;
