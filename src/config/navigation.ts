export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Study in Cyprus",
    href: "/study-in-cyprus",
    children: [
      { label: "Destination guide", href: "/study-in-cyprus" },
      { label: "Application process", href: "/application-process" },
      { label: "Cost calculator", href: "/cost-calculator" },
      { label: "Questions and answers", href: "/faq" },
    ],
  },
  { label: "Universities", href: "/universities" },
  { label: "Courses", href: "/courses" },
  { label: "Services", href: "/services" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About us", href: "/about" },
      { label: "Success stories", href: "/success-stories" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    title: "Explore",
    links: [
      { label: "Universities", href: "/universities" },
      { label: "Courses", href: "/courses" },
      { label: "Cost calculator", href: "/cost-calculator" },
      { label: "Study in Cyprus", href: "/study-in-cyprus" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Our services", href: "/services" },
      { label: "Application process", href: "/application-process" },
      { label: "Book a consultation", href: "/book-consultation" },
      { label: "Questions and answers", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Success stories", href: "/success-stories" },
      { label: "Gallery", href: "/gallery" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalNav = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms and conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];
