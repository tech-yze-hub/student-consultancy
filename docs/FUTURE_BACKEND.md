# Future backend and admin dashboard

## Entities and relationships

| Entity                          | Relationships                                                            |
| ------------------------------- | ------------------------------------------------------------------------ |
| University                      | has many Courses and Media                                               |
| Course                          | belongs to University; has many FeeSchedules, Intakes, Scholarships      |
| FeeSchedule                     | belongs to Course; one per academic year, with FeeItems                  |
| Scholarship                     | many-to-many with Course                                                 |
| BlogPost                        | belongs to Category and AdminUser                                        |
| GalleryAlbum                    | has many Media                                                           |
| Inquiry                         | optionally references University and Course; records consent time        |
| Testimonial                     | optionally references University and Course; records publication consent |
| Service, Faq, Page, SiteSetting | standalone                                                               |
| AdminUser                       | has a Role                                                               |

## API

Public: `GET /api/universities`, `/api/courses`, `/api/posts`, `/api/albums` (plus `/:slug`), `POST /api/inquiries`.
Admin: `GET|POST /api/admin/{resource}`, `PATCH|DELETE /api/admin/{resource}/:id` for universities, courses,
fees, scholarships, posts, albums, media, testimonials, services, pages, settings; `GET|PATCH /api/admin/inquiries`.

## Admin routes

`/admin` (overview), `/admin/login`, then `/admin/{universities,courses,fees,scholarships,blog,gallery,
inquiries,testimonials,services,pages,settings}` under `src/app/(admin)/admin/`.

## Security requirements

- **Authentication:** an established library; hashed passwords; multi-factor for admins.
- **Authorisation:** role checks on the server in every handler and server function, not only in layouts.
- **Sessions:** `HttpOnly`, `Secure`, `SameSite` cookies with expiry and revocation; CSRF protection.
- **Validation:** re-run the Zod schemas on the server.
- **Abuse:** rate limits and bot protection on inquiries and login.
- **Uploads:** allow-list types, limit size, re-encode images, rename files, store outside the app.
- **Database:** least-privilege account, parameterised queries, encrypted backups, audit log.
- **Privacy:** collect the minimum, publish a retention period, delete on schedule and on request.

## Media storage

Object storage with a CDN. Store width, height and alt text; add the host to `images.remotePatterns`.

## Migration from mock data

1. Create the schema. 2. Seed it from `src/data/`. 3. Swap the repository implementations.
2. Keep slugs unchanged so links survive. 5. Revalidate pages when an admin saves.
