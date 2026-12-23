# What to edit to redesign each page

Global: `src/app/globals.css` (tokens), `components/layout/*` (header, footer, mobile bar),
`components/ui/Button.tsx`, `components/shared/*` (headings, cards, CTA, filters).

| Page                          | Files (under `src/`)                                                                      |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| Home                          | `app/(public)/page.tsx` (section order), `components/home/*`                              |
| About                         | `app/(public)/about/page.tsx`, `data/content.ts`                                          |
| Study in Cyprus               | `app/(public)/study-in-cyprus/page.tsx`                                                   |
| Universities                  | `app/(public)/universities/(list)/page.tsx`, `components/universities/UniversityCard.tsx` |
| University detail             | `app/(public)/universities/[slug]/page.tsx`, `components/universities/*`                  |
| Courses                       | `app/(public)/courses/(list)/page.tsx`, `components/courses/CourseCard.tsx`               |
| Course detail                 | `app/(public)/courses/[slug]/page.tsx`, `components/courses/*`                            |
| Calculator                    | `components/cost-calculator/*`                                                            |
| Services, application process | their `page.tsx` files                                                                    |
| Blog                          | `app/(public)/blog/**`, `components/blog/*`                                               |
| Gallery                       | `app/(public)/gallery/**`, `components/gallery/*`                                         |
| Success stories               | `components/testimonials/TestimonialCard.tsx`                                             |
| FAQ                           | `app/(public)/faq/page.tsx`, `FaqAccordion` in `components/shared/Primitives.tsx`         |
| Contact, consultation         | their `page.tsx` files, `components/forms/*`                                              |
| Legal pages                   | their `page.tsx` files, `components/shared/LegalPage.tsx`                                 |
