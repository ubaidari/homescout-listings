# HomeScout Listings

HomeScout is a full-stack real estate portfolio demo built with Next.js 15, React 19, TypeScript, and the App Router. It showcases property discovery, client-side listing filters, property detail previews, and an inquiry system backed by API routes.

## Features

- Brand-first HomeScout landing page with a forest green and warm stone visual system
- Responsive property listing grid with filters for property type and price range
- Property detail modal with listing facts, description, and inquiry shortcut
- API routes for properties and inquiries:
  - `GET /api/properties`
  - `GET /api/properties?type=house`
  - `POST /api/inquiries`
  - `GET /api/inquiries`
- In-memory inquiry store for demo submissions
- Seed data in `lib/data.ts`
- Distinctive real-estate typography using Libre Baskerville and Nunito Sans

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Build

```bash
npm run build
npm run start
```

## Vercel Deployment

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Keep the default framework preset as Next.js.
4. Use the default build command:

```bash
npm run build
```

5. Deploy.

The inquiry store is in-memory for the portfolio demo. For production, replace `lib/store.ts` with a database-backed implementation such as Vercel Postgres, Neon, Supabase, or PlanetScale.
