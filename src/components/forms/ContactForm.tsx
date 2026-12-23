"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactInput } from "@/lib/validation/inquiry";
import { inquiryService } from "@/services/inquiry-service";
import { FormField } from "./FormField";
import { FormStatus } from "./FormStatus";
import { useSubmission } from "./useSubmission";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", email: "", message: "", consent: false },
  });
  const { result, failed, submit } = useSubmission(inquiryService.submitContact);

  return (
    // method="post" keeps personal details out of the URL if JavaScript has not loaded.
    <form method="post" noValidate onSubmit={handleSubmit(submit)} className="space-y-4">
      <p className="text-sm text-muted">Demo form: nothing is sent or stored.</p>
      <FormField id="contact-name" label="Full name" error={errors.fullName?.message}>
        <input className="field" autoComplete="name" {...register("fullName")} />
      </FormField>
      <FormField id="contact-email" label="Email address" error={errors.email?.message}>
        <input className="field" type="email" autoComplete="email" {...register("email")} />
      </FormField>
      <FormField id="contact-message" label="Message" error={errors.message?.message}>
        <textarea className="field" rows={4} {...register("message")} />
      </FormField>
      <div>
        <label className="flex min-h-11 items-start gap-3">
          <input
            type="checkbox"
            className="mt-1 size-5"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <span>I agree to be contacted about my message.</span>
        </label>
        {errors.consent && <p className="text-sm text-danger">{errors.consent.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Checking…" : "Send message (demo)"}
      </Button>
      <FormStatus result={result} failed={failed} />
    </form>
  );
}
