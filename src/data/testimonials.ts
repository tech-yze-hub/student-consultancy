// FICTIONAL demonstration stories. Replace only with real stories you have written consent to publish.
import type { Testimonial } from "@/types/content";

const rows: [string, string, string, string, string][] = [
  [
    "Sample Student A",
    "University of Nicosia",
    "BSc Computer Science",
    "September",
    "The checklist made it easy to see which documents I still needed.",
  ],
  [
    "Sample Student B",
    "European University Cyprus",
    "BSc Nursing",
    "February",
    "I understood the yearly and one-time costs before talking to my family.",
  ],
  [
    "Sample Student C",
    "UCLan Cyprus",
    "BSc Cyber Security",
    "September",
    "Comparing two courses side by side helped me choose with confidence.",
  ],
  [
    "Sample Student D",
    "Frederick University",
    "BSc Civil Engineering",
    "September",
    "My counsellor explained what was confirmed and what was only an estimate.",
  ],
  [
    "Sample Student E",
    "Neapolis University Pafos",
    "MSc Real Estate",
    "February",
    "I had a clear timeline, so nothing was left to the last week.",
  ],
  [
    "Sample Student F",
    "University of Limassol",
    "Diploma in Hotel Operations",
    "June",
    "The arrival briefing answered questions I had not thought to ask.",
  ],
  [
    "Sample Student G",
    "University of Nicosia",
    "MBA",
    "February",
    "I liked that nobody promised me a visa. They explained the process honestly.",
  ],
  [
    "Sample Student H",
    "European University Cyprus",
    "BA Psychology",
    "September",
    "The budget calculator was the first thing I showed my parents.",
  ],
];

export const testimonials: Testimonial[] = rows.map(
  ([name, university, course, intake, quote], i) => ({
    id: `t${i + 1}`,
    name,
    university,
    course,
    intake,
    quote,
  }),
);
