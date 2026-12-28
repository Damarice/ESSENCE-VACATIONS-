# The Essence Vacations

A premium travel website for tailored safaris, beach holidays, romantic escapes, group trips and selected East African journeys.

## What you'll find on the site

- A homepage slideshow, authentic travel-moments gallery and company/team introduction
- Destination pages for Kenya, Tanzania and Rwanda, organised by travel category
- Experience pages for safari, beach, mountain, culture, family, baecations, corporate retreats and concierge services
- Sample itineraries with day-by-day plans, including the 7 Days / 6 Nights Classic Kenya Luxury Safari
- A travel journal, About, Contact and Plan Your Trip pages
- Contact, travel-planning, destination, experience and itinerary enquiry forms backed by one server-side SMTP endpoint
- A travel assistant, WhatsApp contact button and privacy policy
- Responsive Next.js Image delivery, reduced-motion support and keyboard-accessible navigation

## Built with

- Next.js 15 App Router and TypeScript
- Tailwind CSS
- Cormorant Garamond and Manrope via `next/font`
- Framer Motion and Lucide icons
- Nodemailer for private server-side SMTP delivery

## Run locally

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment configuration

Set these variables in a local `.env.local` file or in the deployment environment. `.env.local` is ignored by Git; never commit SMTP credentials or expose them through `NEXT_PUBLIC_*` variables.

```text
NEXT_PUBLIC_SITE_URL=https://your-confirmed-company-domain
SMTP_HOST=mail.essencevacations.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@essencevacations.com
SMTP_PASSWORD=
CONTACT_EMAIL=info@essencevacations.com
```

Use the company's confirmed public URL for `NEXT_PUBLIC_SITE_URL`. Canonical URLs, absolute social-preview images and sitemap entries are omitted until it is configured. All website enquiry forms submit to `/api/inquiries`; the server sends mail to `CONTACT_EMAIL` using the SMTP settings above. Set `SMTP_PASSWORD` locally or in the deployment secret manager. The forms report a configuration or delivery error until SMTP is configured and the mail server accepts a message.

## Project structure

```text
app/          pages and routes
components/   shared navigation, cards, forms and widgets
data/         destinations, experiences, itineraries and site configuration
lib/          SEO, navigation and inquiry helpers
public/       image and video assets
```

## Rights

All rights reserved. The code, text and design are mine, and the photos belong to their owners. Please don't copy the site as it is. If you're learning and something here helps you, feel free to read through it.

Built by Dave Macharia.
