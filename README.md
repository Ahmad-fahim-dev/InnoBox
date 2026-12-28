# InnoBox — Where Research Meets Innovation

The InnoBox marketing site: a research and innovation consultancy fulfilling the
needs of academic researchers, businesses, and innovators.

| Light | Dark |
| --- | --- |
| ![InnoBox home page, light mode](docs/screenshots/home-light.jpg) | ![InnoBox home page, dark mode](docs/screenshots/home-dark.jpg) |

## Stack

- [Next.js](https://nextjs.org/) 15 (App Router) with React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4 (semantic design tokens in `app/globals.css`)
- [Motion](https://motion.dev/) for entrance transitions and the mobile menu
- [lucide-react](https://lucide.dev/) icons

The UI follows Apple's Human Interface Guidelines principles — semantic colour
tokens that follow the system's light/dark setting, a 17 px default text size,
44 px minimum hit areas, visible keyboard focus, `prefers-reduced-motion`,
`prefers-reduced-transparency`, and increased-contrast support. The design
system was built with the open-source
[apple-design-skill](https://github.com/dickwu/apple-design-skill) reference;
no Apple fonts, icons, imagery, or trademarks are used.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Contact form environment variables

The enquiry form posts to `/api/contact`, which delivers email through
[Resend](https://resend.com/). Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key of the Resend account with a verified sending domain |
| `CONTACT_FROM_EMAIL` | Envelope sender address on that verified domain |
| `CONTACT_TO_EMAIL` | Inbox that receives the enquiries |

If these are not set, the form still validates input and falls back to a
`mailto:` handoff so no enquiry is lost.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Unit tests (contact validation) |
| `npm run clean` | Remove build output |

CI (`.github/workflows/ci.yml`) runs lint, type-check, tests, and the build on
every push and pull request.

## Project structure

```
app/                  Routes (/, /about, /services, /contact, POST /api/contact)
components/           Page sections and shared UI
lib/                  Site content data, contact validation + tests
public/images/        Site imagery
```

Site copy lives in `lib/innobox-data.ts`; the contact form request/response
contract and validation rules live in `lib/contact-validation.ts` with tests in
`lib/contact-validation.test.ts`.
