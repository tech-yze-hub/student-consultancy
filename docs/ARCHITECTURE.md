# Architecture

- **Server Components by default.** Client components are limited to navigation, filter drawer, forms,
  calculator, lightbox, video, share buttons, mobile CTA and image fallback.
- **Filters are GET forms.** State lives in the URL, pages filter on the server, and filtering works
  without JavaScript (the mobile drawer button needs it).
- **Accordions and dialogs** use native `<details>` and `<dialog>`.
- **Data flow:** `data/` -> `lib/repositories` -> pages -> presentational components.
- **Business logic** (`lib/calculations.ts`, `repositories/filters.ts`, validation) is pure and tested.
