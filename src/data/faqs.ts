import type { Faq } from "@/types/content";

const rows: [string, string, string][] = [
  ["General", "Who do you help?", "Students in Bangladesh who are considering study in Cyprus."],
  ["General", "Do you help with other countries?", "No. We currently focus only on Cyprus."],
  [
    "University admissions",
    "Can you guarantee admission?",
    "No. The university makes every admission decision.",
  ],
  [
    "University admissions",
    "When should I apply?",
    "Start four to six months before your chosen intake so there is time for documents and the visa process.",
  ],
  [
    "Courses",
    "Can I change my course later?",
    "That depends on the university. Ask about transfer rules before you accept an offer.",
  ],
  [
    "Courses",
    "Are courses taught in English?",
    "Many are, but not all. Check the language of instruction for each course.",
  ],
  [
    "Tuition fees",
    "Are the fees on this website final?",
    "No. They are demonstration estimates and must be confirmed with the university.",
  ],
  [
    "Scholarships",
    "Do scholarships last for the whole course?",
    "Only if the award is renewable and you keep meeting its conditions.",
  ],
  [
    "Student visa",
    "Can you guarantee a student visa?",
    "No. Immigration authorities decide. We help you prepare a complete application.",
  ],
  [
    "Student visa",
    "Can I work while studying?",
    "Work rules depend on your permit and can change. Check the current official rules and do not rely on work to fund your studies.",
  ],
  [
    "Accommodation",
    "Is accommodation included in tuition?",
    "Usually not. Budget for rent separately.",
  ],
  [
    "Consultancy services",
    "What does the service charge cover?",
    "The services listed as included on our services page. University and government fees are separate.",
  ],
  [
    "Application process",
    "What happens after I receive an offer?",
    "You review the conditions, pay any required fee through official channels and prepare your visa application.",
  ],
];

export const faqs: Faq[] = rows.map(([category, question, answer], i) => ({
  id: `f${i + 1}`,
  category,
  question,
  answer,
}));
export const faqCategories = [...new Set(faqs.map((f) => f.category))];
