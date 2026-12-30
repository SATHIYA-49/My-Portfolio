# Sathiya Vasudevan — Data Science Portfolio

A responsive, single-page portfolio presenting Sathiya Vasudevan’s data science education, skills, experience, projects, and contact details.

The site is built with the Next.js App Router. Its page content is server-rendered, while navigation, contact, and motion behavior are kept in focused interactive components. A sage-and-olive, scroll-linked SVG pipeline provides a lightweight decorative background.

## Features

- Responsive sections for About, Skills, Projects, Experience, Education, Certifications, and Contact
- Server-rendered portfolio content with accessible heading structure
- Scroll-linked SVG background and motion effects that respect reduced-motion preferences
- Contact form that opens an email draft; no server-side form service is required
- Locally bundled variable fonts
- Search metadata, Person structured data, a generated Open Graph image, `robots.txt`, and `sitemap.xml`

## Technology

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- Motion and Lucide icons

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

Install the exact dependency versions recorded in the lockfile:

```powershell
npm ci
Copy-Item .env.example .env.local
```

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to `http://localhost:3000` for local development, then start the dev server:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configure the site URL

`NEXT_PUBLIC_SITE_URL` is used to generate canonical metadata, structured data, sitemap, and robots URLs. `.env.example` contains a placeholder value; replace it with the deployed site’s public HTTPS origin before building for production.

Do not include a path or trailing route in the value:

```env
NEXT_PUBLIC_SITE_URL=https://your-deployed-domain.example
```

This is a public URL, not a secret. The application does not currently require other environment variables.

## Content and assets

- `lib/data.ts` — project, skills, education, experience, navigation, and profile links
- `lib/site.ts` — canonical site URL configuration
- `app/page.tsx` — page sections and biography copy
- `app/layout.tsx` — document metadata and Person JSON-LD
- `app/opengraph-image.tsx` — generated 1200 × 630 social-preview image
- `app/robots.ts` and `app/sitemap.ts` — crawler directives and sitemap

Optional files can be added under `public/`:

- `public/resume.pdf` — shows the Resume link when present
- `public/certificate.pdf` — shows the certificate link when present
- `public/projects/<image-name>` — project screenshot path configured by `lib/data.ts`

The page checks for these files before displaying their links or screenshots.

## Production build

Build and run the production version locally:

```powershell
npm ci
npm run build
npm run start
```

The build also runs the project’s TypeScript validation. The homepage, sitemap, robots file, and Open Graph image are generated as static output.

## Deploy

For Vercel:

1. Push the project to a Git repository and import it into Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` in the Production environment to the deployed HTTPS origin.
3. Use the detected Next.js build and start settings.

For another Node.js host, use `npm run build` as the build command and `npm run start` as the start command. Use Node.js 20.9 or newer.
