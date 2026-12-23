export interface Service {
  id: string;
  title: string;
  summary: string;
  description: string;
  included: string[];
  excluded: string[];
  charge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  university: string;
  course: string;
  intake: string;
  quote: string;
  youtubeId?: string;
  image?: string;
}

export interface Faq {
  id: string;
  category: string;
  question: string;
  answer: string;
}
