import type { BlogPost } from "@/types/blog";

export const blogCategories = [
  "Study in Cyprus",
  "University Admissions",
  "Scholarships",
  "Student Visa",
  "Tuition Fees",
  "Living in Cyprus",
  "Student Guidelines",
];

type Section = [heading: string, body: string];
type Seed = [
  slug: string,
  title: string,
  category: string,
  excerpt: string,
  date: string,
  sections: Section[],
];

const seeds: Seed[] = [
  [
    "choosing-a-university-in-cyprus",
    "How to choose a university in Cyprus",
    "Study in Cyprus",
    "Compare course, cost and city before you compare brochures.",
    "2026-12-15",
    [
      [
        "Start with the course",
        "List the subjects you want and the entry rules for each. A university is only a good choice if the course suits you and you can meet its conditions.",
      ],
      [
        "Compare the full cost",
        "Add rent, living costs, insurance and one-time fees to tuition. A lower tuition fee in an expensive area may not save money.",
      ],
      [
        "Check official sources",
        "Confirm recognition, fees and intakes with the university and the relevant Cyprus authorities before paying anything.",
      ],
    ],
  ],
  [
    "application-timeline",
    "Planning your application timeline",
    "University Admissions",
    "Work backwards from your intake date.",
    "2026-12-08",
    [
      [
        "Six months before",
        "Shortlist courses, check entry rules and book an English test if you need one.",
      ],
      ["Four months before", "Collect transcripts and certificates, then submit applications."],
      [
        "Three months before",
        "Review your offer and begin visa preparation. Processing times vary, so leave room for delay.",
      ],
    ],
  ],
  [
    "documents-checklist",
    "The documents most applications ask for",
    "Student Guidelines",
    "Gather these early and keep scans together.",
    "2026-11-30",
    [
      [
        "Core documents",
        "A valid passport, academic certificates, transcripts and photographs are commonly requested.",
      ],
      [
        "Keep them genuine",
        "Never alter a document or use one that is not yours. It can end an application and affect later ones.",
      ],
    ],
  ],
  [
    "understanding-tuition-fees",
    "Understanding what a tuition fee includes",
    "Tuition Fees",
    "Tuition is only one line of your budget.",
    "2026-11-22",
    [
      [
        "Annual and one-time fees",
        "Tuition is charged each academic year. Application and registration fees are usually paid once.",
      ],
      [
        "Ask for it in writing",
        "Request a written fee schedule with the academic year, refund rules and payment dates.",
      ],
    ],
  ],
  [
    "scholarship-questions",
    "Five questions to ask about a scholarship",
    "Scholarships",
    "A discount is only useful if you know its conditions.",
    "2026-11-14",
    [
      [
        "Is it renewable?",
        "Some awards apply to the first year only. Ask what grades you need to keep a renewable one.",
      ],
      [
        "What does it reduce?",
        "Most awards reduce tuition, not living costs. Ask for the exact figure after the discount.",
      ],
    ],
  ],
  [
    "student-visa-preparation",
    "Preparing for a student visa application",
    "Student Visa",
    "Organise early and rely on current official guidance.",
    "2026-11-05",
    [
      [
        "Check the current rules",
        "Requirements and fees change. Use official government and university guidance for your intake.",
      ],
      ["Show clear finances", "Keep genuine, traceable records of how your study will be funded."],
      ["No one can promise approval", "Be cautious of anyone who guarantees a visa."],
    ],
  ],
  [
    "monthly-budget",
    "Building a monthly student budget",
    "Living in Cyprus",
    "Rent, food, transport and a buffer.",
    "2026-10-25",
    [
      ["Fixed costs", "Rent, utilities and phone are the easiest to plan."],
      [
        "Flexible costs",
        "Food, transport and study materials vary. Keep a reserve for the first month, when deposits are due.",
      ],
    ],
  ],
  [
    "finding-accommodation",
    "Finding accommodation safely",
    "Living in Cyprus",
    "Avoid paying a deposit for a room you cannot verify.",
    "2026-10-12",
    [
      [
        "Verify first",
        "Ask for a contract, the landlord's details and a live video tour before sending money.",
      ],
      [
        "Think about the commute",
        "A cheaper room far from campus can cost more in transport and time.",
      ],
    ],
  ],
  [
    "english-language-tests",
    "English language requirements explained",
    "University Admissions",
    "Which proof you need depends on the course.",
    "2026-09-28",
    [
      [
        "Accepted tests",
        "Many universities accept IELTS or other tests, and some run their own placement test.",
      ],
      [
        "Plan the date",
        "Book early enough to receive your result before the application deadline.",
      ],
    ],
  ],
  [
    "first-week-in-cyprus",
    "Your first week in Cyprus",
    "Student Guidelines",
    "What to sort out after you land.",
    "2026-09-10",
    [
      [
        "Register with the university",
        "Complete enrolment and ask the international office about permit steps and deadlines.",
      ],
      [
        "Settle the basics",
        "Get a local SIM, learn your bus route and save emergency contacts, including 112.",
      ],
    ],
  ],
];

const covers = ["campus", "library", "city", "coast"];
const slugify = (v: string) =>
  v
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const blogPosts: BlogPost[] = seeds.map(
  ([slug, title, category, excerpt, date, sections], i) => ({
    id: `b${i + 1}`,
    slug,
    title,
    category,
    excerpt,
    coverImage: `/images/gallery/${covers[i % covers.length]}.webp`,
    author: "Editorial team",
    publishedAt: date,
    updatedAt: date,
    featured: i === 0,
    sections: sections.map(([heading, body]) => ({
      id: slugify(heading),
      heading,
      paragraphs: [body],
    })),
    seo: { title, description: excerpt },
  }),
);
