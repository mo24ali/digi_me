# Digital Menu & Smart Review Hub

A lightweight, mobile-first multi-café menu built with Next.js App Router, TypeScript and Tailwind CSS. Café data is stored locally in `src/data/cafes.json`; no database or AI service is used.

The menu and review experience are available in English, French, Arabic, and Moroccan Darija. Use the language selector on the menu or review page; Arabic and Darija switch the layout to right-to-left. Interface text and demo dish translations are maintained in `src/lib/i18n.ts`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The demo menu is at `/menu/demo-cafe`; optionally append `?table=4` to show a table number.

## Add a café

Add an object to the array in `src/data/cafes.json` with a unique URL-safe `slug`, café branding, Wi-Fi credentials, review/social links, a WhatsApp number in international digits (for Morocco, `212...`), and menu `categories` with `items` (`name`, `description`, numeric `price` in DH, optional `badge`). Copy the existing `demo-cafe` object as a starting point. The route `/menu/<slug>` and its `/review` page are generated at build time from this file. Rebuild/redeploy after editing data.

## Deploy to Vercel

Push the repository to GitHub and import it in Vercel, or run `npx vercel` from the project directory. The project uses `next build` and static export (`output: "export"`), so menu pages are served as static assets from Vercel's CDN. No environment variables or paid integrations are required.
