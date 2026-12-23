// DEMONSTRATION DATA. Names, cities and websites refer to real institutions; every other
// detail (requirements, intakes, facilities, years) must be verified before publishing.
import type { University } from "@/types/university";
import type { Intake, StudyLevel } from "@/types/common";

interface Seed {
  id: string;
  name: string;
  city: string;
  year: number;
  website: string;
  focus: string;
  levels: StudyLevel[];
  intakes: Intake[];
  featured?: boolean;
}

const seeds: Seed[] = [
  {
    id: "university-of-nicosia",
    name: "University of Nicosia",
    city: "Nicosia",
    year: 1980,
    website: "https://www.unic.ac.cy",
    focus: "business, computing and health sciences",
    levels: ["Foundation", "Undergraduate", "Postgraduate", "Doctoral"],
    intakes: ["February", "June", "September"],
    featured: true,
  },
  {
    id: "european-university-cyprus",
    name: "European University Cyprus",
    city: "Nicosia",
    year: 2007,
    website: "https://euc.ac.cy",
    focus: "health, business and the humanities",
    levels: ["Foundation", "Undergraduate", "Postgraduate", "Doctoral"],
    intakes: ["February", "September"],
    featured: true,
  },
  {
    id: "frederick-university",
    name: "Frederick University",
    city: "Nicosia",
    year: 2007,
    website: "https://www.frederick.ac.cy",
    focus: "engineering, design and technology",
    levels: ["Diploma", "Undergraduate", "Postgraduate", "Doctoral"],
    intakes: ["February", "September"],
  },
  {
    id: "neapolis-university-pafos",
    name: "Neapolis University Pafos",
    city: "Paphos",
    year: 2010,
    website: "https://www.nup.ac.cy",
    focus: "business, architecture and social sciences",
    levels: ["Undergraduate", "Postgraduate", "Doctoral"],
    intakes: ["February", "September"],
    featured: true,
  },
  {
    id: "uclan-cyprus",
    name: "UCLan Cyprus",
    city: "Larnaca",
    year: 2012,
    website: "https://www.uclancyprus.ac.cy",
    focus: "business, computing and hospitality with a British academic model",
    levels: ["Foundation", "Undergraduate", "Postgraduate"],
    intakes: ["February", "September"],
    featured: true,
  },
  {
    id: "university-of-limassol",
    name: "University of Limassol",
    city: "Limassol",
    year: 2007,
    website: "https://www.uol.ac.cy",
    focus: "business, maritime and applied studies",
    levels: ["Diploma", "Undergraduate", "Postgraduate"],
    intakes: ["June", "September"],
  },
];

export const universities: University[] = seeds.map((s) => ({
  id: s.id,
  slug: s.id,
  name: s.name,
  shortDescription: `A university in ${s.city} with study options in ${s.focus}.`,
  description: `${s.name} is based in ${s.city} and offers study options in ${s.focus}. This profile is sample content for layout purposes. Confirm programmes, entry rules and campus details on the official website before you decide.`,
  logo: `/images/universities/${s.id}-logo.webp`,
  coverImage: `/images/universities/${s.id}.webp`,
  city: s.city,
  country: "Cyprus",
  establishedYear: s.year,
  website: s.website,
  accreditations: [],
  studyLevels: s.levels,
  admissionRequirements: [
    "Completed secondary education (HSC or equivalent) for undergraduate entry",
    "A recognised bachelor degree for postgraduate entry",
    "Academic transcripts and a valid passport",
  ],
  languageRequirements: [
    "Proof of English ability, such as IELTS or an accepted alternative",
    "Some applicants may be asked to take a university placement test",
  ],
  facilities: ["Library", "Computer labs", "Student support office", "Cafeteria", "Study spaces"],
  accommodation:
    "Students usually choose university-arranged halls or private shared flats. Availability and prices change each intake, so ask before you book or pay a deposit.",
  availableIntakes: s.intakes,
  gallery: ["campus", "library", "city"].map((n) => `/images/gallery/${n}.webp`),
  featured: s.featured ?? false,
  seo: {
    title: `${s.name}, ${s.city}`,
    description: `Courses, estimated fees and entry information for ${s.name} in ${s.city}, Cyprus.`,
  },
}));
