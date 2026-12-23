# Routes

Static: `/`, `/about`, `/study-in-cyprus`, `/services`, `/application-process`, `/gallery`,
`/success-stories`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/disclaimer`,
`/sitemap.xml`, `/robots.txt`.

Pre-generated: `/universities/[slug]`, `/courses/[slug]`, `/blog/[slug]`, `/gallery/[slug]`.

Rendered per request (they read the query string):

| Route                | Parameters                                                           |
| -------------------- | -------------------------------------------------------------------- |
| `/universities`      | q, city, level, category, maxFee, intake, sort, page                 |
| `/courses`           | q, university, level, category, maxFee, duration, intake, sort, page |
| `/blog`              | q, category, page                                                    |
| `/faq`               | q, category                                                          |
| `/cost-calculator`   | course                                                               |
| `/book-consultation` | university, course, request=quotation                                |
