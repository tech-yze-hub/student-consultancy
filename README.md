# Student consultancy website (Cyprus)

Frontend for a Bangladesh-based consultancy helping students study in Cyprus.
No database, API key or environment variable is needed.

> **All fees, intakes, requirements, testimonials and contact details are demonstration data.**
> University names and websites are real; everything said about them must be verified.

## Stack

Next.js 16 (App Router), React 19, TypeScript 5 (strict), Tailwind CSS 4, React Hook Form, Zod,
lucide-react, date-fns, Vitest and React Testing Library. Node 22.12 or newer.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the build
npm run typecheck
npm run lint
npm run test
npm run format
```

## Structure

```text
src/app/(public)/   one folder per route (thin page files)
src/components/     ui, layout, shared, and one folder per feature
src/config/         site.ts (brand, contact, currency), navigation.ts
src/data/           mock content
src/lib/            calculations, currency, SEO, validation, repositories
src/services/       inquiry submission (demo)
src/types/          shared types
tests/              Vitest tests
```

Routes are listed in [docs/ROUTES.md](docs/ROUTES.md), design edits in [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md).

## Common changes

| Task                               | Edit                                                                                                                                |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Agency name, contact, social links | `src/config/site.ts`                                                                                                                |
| Logo                               | replace `public/images/branding/logo.svg` and `src/app/icon.svg`                                                                    |
| Colours, fonts, radius, shadows    | `@theme` in `src/app/globals.css` (also `themeColor` in `src/app/layout.tsx`)                                                       |
| Menus and footer links             | `src/config/navigation.ts`                                                                                                          |
| Add a university                   | add a row to `seeds` in `src/data/universities.ts`; add `<id>.webp` (900x600) and `<id>-logo.webp` to `public/images/universities/` |
| Add a course                       | add a row to `seeds` in `src/data/courses.ts`                                                                                       |
| Tuition and fees                   | tuition: the course row. Other fees: the `fees` object in the same file                                                             |
| Add a blog post                    | `src/data/blogs.ts`                                                                                                                 |
| Add a gallery album                | `src/data/gallery.ts`; images go in `public/images/gallery/`                                                                        |
| Currency and exchange rate         | `demoExchangeRate` in `src/config/site.ts`                                                                                          |

Fees are stored in EUR and converted only for display.

## Replacing mock data with an API

1. Implement the interfaces in `src/lib/repositories/index.ts` using `fetch`, Prisma or SQL.
2. Services, FAQs and testimonials are imported from `src/data/` directly; add repositories for them
   when they become admin-managed.
3. Implement `InquiryService` in `src/services/inquiry-service.ts` with `mode: "live"`, then update
   the demo wording in the two forms and the privacy policy.
4. Remove `dynamicParams = false` on detail pages and add revalidation, so new records appear without a rebuild.

The admin plan is in [docs/FUTURE_BACKEND.md](docs/FUTURE_BACKEND.md).

## Deployment

Needs a Node server or a platform that runs Next.js (for example Vercel): listing pages, the calculator
and the consultation page render on request. A static export is not supported as written.
Set `NEXT_PUBLIC_SITE_URL` to the real domain **before building**.

## Calculation rules

One-time fees are charged once. Annual fees are charged per started academic year. Tuition and living
costs are pro-rated by months, at 12 months a year. A non-renewable scholarship reduces first-year
tuition only. Living costs exclude accommodation.

## Known limitations

- Forms send nothing.
- Artwork is placeholder illustration, not photography.
- One gallery video is a public sample; testimonials have no videos until you add `youtubeId`.
- The exchange rate is fixed, not live.
- No admin, authentication or database.
- Legal pages are drafts needing professional review.
- ESLint is on v9 because the Next.js lint plugins are used with it here; npm prints a deprecation notice.
