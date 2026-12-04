# Neil Stern — personal site

Next.js (App Router) + Tailwind CSS. Multi-page static site, no database. The contact form
sends email through [Resend](https://resend.com) using a Server Action.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Contact form (Resend)

Set these in `.env.local` (and in your hosting provider's env settings):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key from resend.com |
| `CONTACT_FROM_EMAIL` | Sender, on a domain verified in Resend (use `onboarding@resend.dev` for testing) |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, for social preview images |

Visitors' address is set as `reply-to`, so you can answer straight from your inbox.
A hidden honeypot field filters basic spam bots.

## Pages

| Route | File |
| --- | --- |
| `/` | `src/app/page.tsx` (hero, key figures, overview cards, clients, CTA) |
| `/board-service` | `src/app/board-service/page.tsx` |
| `/experience` | `src/app/experience/page.tsx` |
| `/advisory` | `src/app/advisory/page.tsx` |
| `/expert-witness` | `src/app/expert-witness/page.tsx` |
| `/insights` | `src/app/insights/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` (form) |

Header and footer are in `src/app/layout.tsx`, so they appear on every page.

## Editing content

- All copy, menu items and image choices: `src/lib/content.ts`
- Page bodies: `src/components/sections.tsx`
- Shared pieces (page banner, CTA band, buttons): `src/components/ui.tsx`
- Contact page + footer: `src/components/Contact.tsx`, form: `src/components/ContactForm.tsx`
- Colors & fonts: `src/app/globals.css` (`@theme`)
- Portrait: `public/neil-stern.jpg` (extracted from the original HTML)
- Stock photos are free Unsplash images, loaded via `src/lib/image-loader.ts`
