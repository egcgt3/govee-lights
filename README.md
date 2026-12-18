# Outdoor Glow — Govee outdoor light installation site

Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Where to edit

| What | File |
| --- | --- |
| Business name, phone, email, service area, hours | `src/lib/site.ts` |
| All photos (currently Unsplash placeholders) | `src/lib/images.ts` |
| Pastel colors & fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Page sections (services, FAQ, process…) | `src/components/Sections.tsx`, `Hero.tsx` |
| Contact form fields | `src/components/ContactForm.tsx`, `src/lib/contact.ts` |
| Contact form handling (server action) | `src/app/actions/contact.ts` |

## Using your own images

Drop files into `public/images/`, then change the `src` values in
`src/lib/images.ts` to paths like `"/images/hero.jpg"`.

## Contact form

Submissions are validated on the server and currently **logged to the
terminal** running `npm run dev`. To actually receive leads, add email
delivery (e.g. Resend or SendGrid) or a database write where the `TODO`
is in `src/app/actions/contact.ts`.
