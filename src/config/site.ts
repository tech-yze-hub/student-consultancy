/** Single place to rebrand the website. Every value here is a placeholder. */
export const siteConfig = {
  name: "Cyprus Pathway",
  description:
    "Student consultancy in Bangladesh helping students explore universities, courses and study costs in Cyprus.",
  logo: "/images/branding/logo.svg",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contact: {
    email: "hello@example.com",
    phone: "+880 1XXX-XXXXXX",
    whatsapp: "",
    address: "Your office address, Bangladesh",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bangladesh",
    hours: ["Saturday to Thursday: 10:00 to 18:00", "Friday: closed"],
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
  currencies: ["EUR", "BDT"] as const,
  /** Demonstration rate only. It is not a live exchange rate. */
  demoExchangeRate: { BDT_PER_EUR: 140, label: "Demonstration rate, not live" },
  academicYear: "2027/28",
};
