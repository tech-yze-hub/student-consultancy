import type { Service } from "@/types/content";

const make = (
  id: string,
  title: string,
  summary: string,
  included: string[],
  excluded: string[],
  charge = "Part of the consultancy service charge",
): Service => ({
  id,
  title,
  summary,
  included,
  excluded,
  charge,
  description: `${summary} We explain each step and you make the final decisions.`,
});

export const services: Service[] = [
  make(
    "counselling",
    "Initial counselling",
    "A first conversation about your goals, results and budget.",
    ["Goal and budget review", "Overview of suitable study levels"],
    ["A guarantee of admission"],
    "Free in this sample",
  ),
  make(
    "university-selection",
    "University selection",
    "A shortlist of universities that fit your plans.",
    ["Comparison of locations and fees", "Entry requirement check"],
    ["Paid rankings or placements"],
  ),
  make(
    "course-selection",
    "Course selection",
    "Help choosing a course you are eligible for.",
    ["Module and duration comparison", "Career direction discussion"],
    ["Promises about jobs after study"],
  ),
  make(
    "admission",
    "Admission application",
    "Preparing and submitting your application.",
    ["Form completion support", "Follow-up with the university"],
    ["University application fees"],
  ),
  make(
    "documents",
    "Document preparation",
    "A clear checklist and review of your paperwork.",
    ["Document checklist", "Completeness review"],
    ["Translation, attestation and notary fees", "Creating or altering documents"],
  ),
  make(
    "scholarships",
    "Scholarship guidance",
    "Finding awards you may be eligible to apply for.",
    ["Eligibility review", "Application reminders"],
    ["A guarantee that any award is given"],
  ),
  make(
    "visa",
    "Visa application assistance",
    "Guidance on preparing a student visa application.",
    ["Checklist and form guidance", "Interview preparation where relevant"],
    ["Government and embassy fees", "A guarantee of visa approval"],
  ),
  make(
    "accommodation",
    "Accommodation guidance",
    "Options for where to live when you arrive.",
    ["Area and cost comparison"],
    ["Rent and deposits"],
  ),
  make(
    "pre-departure",
    "Pre-departure assistance",
    "Getting ready to travel and settle in.",
    ["Packing and arrival briefing", "Contact points on arrival"],
    ["Flights and travel insurance"],
  ),
];
