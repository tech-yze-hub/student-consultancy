// DEMONSTRATION DATA. Course availability, fees and requirements are invented samples.
import { siteConfig } from "@/config/site";
import { universities } from "./universities";
import type { Course } from "@/types/course";
import type { StudyLevel } from "@/types/common";

type Seed = [
  universityId: string,
  title: string,
  category: string,
  level: StudyLevel,
  tuition: number,
  featured?: boolean,
];

const UNIC = "university-of-nicosia";
const EUC = "european-university-cyprus";
const FRED = "frederick-university";
const NUP = "neapolis-university-pafos";
const UCLAN = "uclan-cyprus";
const UOL = "university-of-limassol";

const seeds: Seed[] = [
  [UNIC, "BSc Computer Science", "Computing", "Undergraduate", 8800, true],
  [UNIC, "BBA Business Administration", "Business", "Undergraduate", 8400],
  [UNIC, "MBA Master of Business Administration", "Business", "Postgraduate", 9600, true],
  [UNIC, "Foundation in Business and Computing", "Business", "Foundation", 6200],
  [UNIC, "PhD in Education", "Education", "Doctoral", 7800],
  [EUC, "BSc Nursing", "Health", "Undergraduate", 8200, true],
  [EUC, "BSc Physiotherapy", "Health", "Undergraduate", 9800],
  [EUC, "MSc Public Health", "Health", "Postgraduate", 8600],
  [EUC, "BA Psychology", "Social Sciences", "Undergraduate", 8300],
  [EUC, "Foundation in Health Sciences", "Health", "Foundation", 6500],
  [FRED, "BSc Civil Engineering", "Engineering", "Undergraduate", 8100],
  [FRED, "BSc Electrical Engineering", "Engineering", "Undergraduate", 8100],
  [FRED, "MSc Web and Smart Systems", "Computing", "Postgraduate", 7600],
  [FRED, "Diploma in Graphic Design", "Design", "Diploma", 5600],
  [NUP, "BSc Architecture", "Design", "Undergraduate", 8500],
  [NUP, "BSc Accounting and Finance", "Business", "Undergraduate", 7400],
  [NUP, "MSc Real Estate", "Business", "Postgraduate", 7900],
  [NUP, "BSc Applied Informatics", "Computing", "Undergraduate", 7500],
  [UCLAN, "BSc Cyber Security", "Computing", "Undergraduate", 9900, true],
  [UCLAN, "BSc Hospitality Management", "Hospitality", "Undergraduate", 9200, true],
  [UCLAN, "MSc Data Science", "Computing", "Postgraduate", 10500],
  [UCLAN, "Foundation in Science and Engineering", "Engineering", "Foundation", 7000],
  [UOL, "Diploma in Hotel Operations", "Hospitality", "Diploma", 4800, true],
  [UOL, "BBA Shipping and Logistics", "Business", "Undergraduate", 7200],
  [UOL, "MSc Maritime Management", "Business", "Postgraduate", 8200],
  [UOL, "Diploma in Information Technology", "Computing", "Diploma", 5000],
];

const DURATION: Record<StudyLevel, number> = {
  Foundation: 1,
  Diploma: 2,
  Undergraduate: 4,
  Postgraduate: 1.5,
  Doctoral: 3,
};

const modulesByCategory: Record<string, string[]> = {
  Computing: [
    "Programming",
    "Databases",
    "Computer networks",
    "Software engineering",
    "Final project",
  ],
  Business: [
    "Principles of management",
    "Accounting",
    "Marketing",
    "Business law",
    "Final project",
  ],
  Health: [
    "Human anatomy",
    "Physiology",
    "Professional ethics",
    "Research methods",
    "Supervised practice",
  ],
  Engineering: [
    "Engineering mathematics",
    "Mechanics",
    "Design studio",
    "Project management",
    "Final project",
  ],
  Design: [
    "Visual fundamentals",
    "Design history",
    "Digital tools",
    "Studio practice",
    "Portfolio",
  ],
  Hospitality: [
    "Service operations",
    "Food and beverage",
    "Tourism economics",
    "Customer experience",
    "Industry project",
  ],
  Education: [
    "Research design",
    "Qualitative methods",
    "Quantitative methods",
    "Academic writing",
    "Thesis",
  ],
  "Social Sciences": [
    "Research methods",
    "Statistics",
    "Developmental studies",
    "Ethics",
    "Dissertation",
  ],
};

const careersByCategory: Record<string, string[]> = {
  Computing: ["Software developer", "Systems analyst", "IT support specialist"],
  Business: ["Business analyst", "Operations coordinator", "Marketing executive"],
  Health: ["Clinical roles, subject to professional registration", "Health programme coordinator"],
  Engineering: ["Site or design engineer", "Project engineer"],
  Design: ["Designer", "Design studio assistant"],
  Hospitality: ["Front office supervisor", "Events coordinator"],
  Education: ["Researcher", "Lecturer, subject to institutional requirements"],
  "Social Sciences": ["Research assistant", "Community programme officer"],
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const courses: Course[] = seeds.map(
  ([universityId, title, category, studyLevel, tuition, featured], index) => {
    const university = universities.find((u) => u.id === universityId);
    if (!university) throw new Error(`Unknown university: ${universityId}`);
    const slug = `${slugify(title)}-${universityId}`;
    const postgraduate = studyLevel === "Postgraduate" || studyLevel === "Doctoral";

    return {
      id: `course-${index + 1}`,
      slug,
      universityId,
      title,
      category,
      studyLevel,
      duration: DURATION[studyLevel],
      durationUnit: "years",
      studyMode: "Full-time",
      language: "English",
      description: `${title} at ${university.name} is a full-time ${studyLevel.toLowerCase()} option in ${category.toLowerCase()}. This description is sample content.`,
      learningOutcomes: [
        `Explain the core ideas of ${category.toLowerCase()}`,
        "Apply methods and tools to practical problems",
        "Research, write and present findings clearly",
      ],
      modules: modulesByCategory[category] ?? [],
      admissionRequirements: postgraduate
        ? [
            "A recognised bachelor degree in a suitable subject",
            "Academic transcripts",
            "Statement of purpose",
          ]
        : ["HSC or equivalent secondary qualification", "Academic transcripts"],
      languageRequirements: [
        postgraduate
          ? "IELTS 6.0 or accepted equivalent (sample)"
          : "IELTS 5.5 or accepted equivalent (sample)",
      ],
      requiredDocuments: [
        "Passport",
        "Academic certificates and transcripts",
        "English test result",
        "Passport-size photographs",
        ...(postgraduate ? ["Reference letters"] : []),
      ],
      intakes: university.availableIntakes,
      applicationDeadlines: university.availableIntakes.map((intake) => ({
        intake,
        note: `Aim to apply at least three months before the ${intake} intake. Confirm the exact date with the university.`,
      })),
      fees: {
        currency: "EUR",
        academicYear: siteConfig.academicYear,
        lastUpdated: "2026-12-22",
        tuitionPerYear: tuition,
        oneTime: {
          application: {
            id: "application",
            label: "Application fee",
            amount: 100,
            status: "estimate",
          },
          registration: {
            id: "registration",
            label: "Registration fee",
            amount: 250,
            status: "estimate",
          },
          visaDocuments: {
            id: "visa",
            label: "Visa and documentation",
            amount: 700,
            status: "estimate",
          },
          consultancy: {
            id: "consultancy",
            label: "Consultancy service charge",
            amount: 500,
            status: "estimate",
          },
        },
        annual: [
          {
            id: "student-services",
            label: "Student services fee",
            amount: 200,
            status: "estimate",
          },
          { id: "insurance", label: "Health insurance", amount: 180, status: "estimate" },
        ],
        monthly: { accommodation: 300, living: 320 },
        optional: [
          {
            id: "airfare",
            label: "One-way flight",
            amount: 800,
            status: "estimate",
            frequency: "one-time",
          },
          {
            id: "pickup",
            label: "Airport pickup",
            amount: 60,
            status: "estimate",
            frequency: "one-time",
          },
          {
            id: "books",
            label: "Books and supplies",
            amount: 300,
            status: "estimate",
            frequency: "annual",
          },
        ],
      },
      scholarships: [
        {
          id: "entry",
          name: "Entry merit award",
          type: "percent",
          value: 20,
          renewable: false,
          conditions: "Sample award for strong results. First year only. Not guaranteed.",
        },
        {
          id: "progress",
          name: "Academic progress award",
          type: "percent",
          value: 10,
          renewable: true,
          conditions:
            "Sample award renewed only while the required grades are kept. Not guaranteed.",
        },
      ],
      careerOpportunities: careersByCategory[category] ?? [],
      featured: featured ?? false,
      seo: {
        title: `${title} at ${university.name}`,
        description: `Sample fees, duration and entry requirements for ${title} at ${university.name}, ${university.city}.`,
      },
    };
  },
);
