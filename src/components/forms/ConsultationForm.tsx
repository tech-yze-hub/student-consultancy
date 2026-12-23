"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { consultationSchema, type ConsultationInput } from "@/lib/validation/inquiry";
import { inquiryService } from "@/services/inquiry-service";
import { FormField } from "./FormField";
import { FormStatus } from "./FormStatus";
import { useSubmission } from "./useSubmission";

export interface ConsultationFormProps {
  universities: { id: string; name: string }[];
  courses: { slug: string; title: string; universityId: string }[];
  defaults: { university: string; course: string; studyLevel: string };
}

const LEVELS = ["Foundation", "Diploma", "Undergraduate", "Postgraduate", "Doctoral"];
const QUALIFICATIONS = [
  "SSC or equivalent",
  "HSC or equivalent",
  "Diploma",
  "Bachelor degree",
  "Master degree",
];
const BUDGETS = ["Under €10,000", "€10,000 to €15,000", "Over €15,000", "Not sure yet"];
const options = (values: string[]) => values.map((v) => <option key={v}>{v}</option>);

export function ConsultationForm({ universities, courses, defaults }: ConsultationFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      qualification: "",
      intake: "",
      budget: "",
      message: "",
      consent: false,
      ...defaults,
    },
  });
  const university = useWatch({ control, name: "university" });
  const { result, failed, submit } = useSubmission(inquiryService.submitConsultation);
  const visibleCourses = courses.filter((c) => !university || c.universityId === university);

  return (
    <form method="post" noValidate onSubmit={handleSubmit(submit)} className="space-y-5">
      <p className="rounded-md bg-amber-50 p-4 text-sm text-amber-950">
        This is a demonstration form. It checks your entries but does not send or save them.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField id="fullName" label="Full name" error={errors.fullName?.message}>
          <input className="field" autoComplete="name" {...register("fullName")} />
        </FormField>
        <FormField id="email" label="Email address" error={errors.email?.message}>
          <input className="field" type="email" autoComplete="email" {...register("email")} />
        </FormField>
        <FormField id="phone" label="Phone number" error={errors.phone?.message}>
          <input className="field" type="tel" autoComplete="tel" {...register("phone")} />
        </FormField>
        <FormField
          id="qualification"
          label="Latest academic qualification"
          error={errors.qualification?.message}
        >
          <select className="field" {...register("qualification")}>
            <option value="">Choose one</option>
            {options(QUALIFICATIONS)}
          </select>
        </FormField>
        <FormField id="university" label="Preferred university (optional)">
          <select
            className="field"
            {...register("university", { onChange: () => setValue("course", "") })}
          >
            <option value="">Not decided</option>
            {universities.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="course" label="Preferred course (optional)">
          <select className="field" {...register("course")}>
            <option value="">Not decided</option>
            {visibleCourses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {university
                  ? c.title
                  : `${c.title}, ${universities.find((u) => u.id === c.universityId)?.name}`}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="studyLevel" label="Study level" error={errors.studyLevel?.message}>
          <select className="field" {...register("studyLevel")}>
            <option value="">Choose one</option>
            {options(LEVELS)}
          </select>
        </FormField>
        <FormField id="intake" label="Preferred intake" error={errors.intake?.message}>
          <select className="field" {...register("intake")}>
            <option value="">Choose one</option>
            {options(["February", "June", "September", "Not sure yet"])}
          </select>
        </FormField>
        <FormField id="budget" label="Estimated first-year budget (optional)">
          <select className="field" {...register("budget")}>
            <option value="">Choose one</option>
            {options(BUDGETS)}
          </select>
        </FormField>
      </div>
      <FormField
        id="message"
        label="Anything else we should know? (optional)"
        error={errors.message?.message}
      >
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
          <span>
            I agree to be contacted about this inquiry, as described in the{" "}
            <Link href="/privacy-policy" className="underline">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p className="text-sm text-danger">{errors.consent.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Checking…" : "Request consultation (demo)"}
      </Button>
      <FormStatus result={result} failed={failed} />
    </form>
  );
}
