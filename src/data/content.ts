export const processSteps = [
  { title: "Initial consultation", text: "We talk about your results, goals and budget." },
  {
    title: "University and course selection",
    text: "You compare a shortlist and choose where to apply.",
  },
  { title: "Document preparation", text: "We check your documents against a clear list." },
  { title: "Application submission", text: "Your application goes to the university." },
  { title: "Admission decision", text: "The university decides and may set conditions." },
  { title: "Visa assistance", text: "We help you prepare the student visa application." },
  { title: "Pre-departure guidance", text: "Travel, housing and arrival are planned." },
];

export const detailedSteps = [
  ["Initial counselling", "Share your goals, results and budget."],
  ["Eligibility assessment", "We compare your profile with typical entry rules."],
  ["University selection", "Shortlist universities by city, fees and courses."],
  ["Course selection", "Pick courses you are eligible for."],
  ["Document collection", "Gather genuine, complete documents."],
  ["Application submission", "Submit through the university's official channel."],
  ["Offer letter", "Read the conditions and deadlines carefully."],
  ["Fee payment", "Pay only to verified official accounts and keep receipts."],
  ["Visa application", "Prepare and submit the student visa application."],
  ["Pre-departure preparation", "Book travel, arrange housing and pack."],
  ["Arrival guidance", "Enrol, settle in and complete permit steps."],
].map(([title = "", text = ""]) => ({ title, text }));

export const documentChecklist = [
  "Valid passport",
  "Academic certificates and transcripts",
  "English test result, if required",
  "Passport-size photographs",
  "Proof of funds",
  "Medical and police documents, if requested",
  "Reference letters and statement of purpose, for postgraduate study",
];

export const whyCyprus = [
  {
    icon: "graduation",
    title: "International education",
    text: "Many programmes are taught in English to students from several countries.",
  },
  {
    icon: "wallet",
    title: "Range of budgets",
    text: "Fees differ widely, so you can compare options against what you can afford.",
  },
  {
    icon: "book",
    title: "Academic choice",
    text: "Study options from foundation to doctoral level.",
  },
  {
    icon: "sun",
    title: "Mediterranean life",
    text: "Warm summers, coastal cities and a compact island to explore.",
  },
  {
    icon: "users",
    title: "Student community",
    text: "Meet classmates from different countries and backgrounds.",
  },
  {
    icon: "briefcase",
    title: "Career skills",
    text: "Build knowledge and experience. Jobs and work permission are never guaranteed.",
  },
] as const;

export const reasons = [
  ["Personalised counselling", "Advice that starts from your results and budget."],
  ["Transparent pricing", "Service charges shown separately from university and government fees."],
  ["Application guidance", "A clear next step at every stage."],
  ["University selection support", "Honest comparison, including drawbacks."],
  ["Documentation assistance", "Checklists and review before anything is submitted."],
  ["Student-focused support", "You and your family make the decisions."],
].map(([title = "", text = ""]) => ({ title, text }));

export const team = [
  { role: "Lead counsellor", text: "Replace with a team member's name and background." },
  { role: "Admissions coordinator", text: "Replace with a team member's name and background." },
  { role: "Student support officer", text: "Replace with a team member's name and background." },
];
