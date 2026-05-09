# imicrons Internship Website

Premium, responsive Next.js website for the imicrons software internship and career readiness program in Krishnankovil.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- npm

## Local Setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production Build

Create a production build:

```bash
npm run build
```

Run the production server after building:

```bash
npm run start
```

Run the TypeScript check:

```bash
npm run typecheck
```

## Environment Variables

This project does not require any private API keys or secrets.

Optional public setting:

```env
NEXT_PUBLIC_SITE_URL=https://imicrons-website-git-main-shinnydhinesh-gmailcoms-projects.vercel.app
```

Use this value for the production domain so canonical links, Open Graph URLs, `robots.txt`, and `sitemap.xml` are generated correctly. The project falls back to `https://imicrons-website-git-main-shinnydhinesh-gmailcoms-projects.vercel.app` when this variable is not set. After the custom domain is connected, update it to the final domain and redeploy.

Copy `.env.example` to `.env.local` for local testing if needed. Do not commit real `.env` files.

## Vercel Deployment

1. Push this project to a GitHub repository.
2. Go to Vercel and create a new project.
3. Import the GitHub repository.
4. Select the Next.js framework preset.
5. Keep the install command as `npm install`.
6. Keep the build command as `npm run build`.
7. Leave the output directory as the Vercel default for Next.js.
8. Add `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings if you already know the production URL.
9. Click Deploy.
10. Test the production URL after deployment.

No custom `vercel.json` is required. Vercel handles Next.js routing, static assets, and server output automatically.

## Custom Domain Later

1. Buy a domain from any domain provider.
2. Open the Vercel project and go to Settings > Domains.
3. Add the custom domain.
4. Update DNS records exactly as Vercel instructs. This usually means an A record for the root domain or a CNAME for a subdomain.
5. Wait for DNS propagation.
6. Vercel will issue HTTPS automatically.
7. Update `NEXT_PUBLIC_SITE_URL` to the final domain, for example `https://www.example.com`.
8. Redeploy so canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml` use the live domain.

## Contact Form Note

The contact form is a frontend conversion form that opens a WhatsApp message with the visitor's details. Call and WhatsApp actions use direct links. No backend or private form service is required for the current setup.

If you want email delivery, CRM capture, or database storage later, connect the form to a Vercel Serverless Function, a trusted form service, or a CRM API. Do not place private API keys in frontend code.

## SEO Files

The project includes:

- Page metadata and Open Graph metadata
- SVG favicon
- `robots.txt`
- `sitemap.xml`
- Educational organization structured data
- Semantic page sections and accessible image text

Replace `NEXT_PUBLIC_SITE_URL` when the final domain is available.

## Troubleshooting

- Use Node.js 20.9 or newer.
- If dependencies behave strangely, remove `node_modules` and run `npm install` again.
- If a production build looks stale, remove `.next` and run `npm run build` again.
- If port 3000 is already in use, stop the existing server or run Next.js on another port.
- If metadata still shows the previous domain, set `NEXT_PUBLIC_SITE_URL` in Vercel and redeploy.

## Pre-Launch Checklist

- `npm install` completes successfully.
- `npm run typecheck` passes.
- `npm run build` passes.
- `npm run start` serves the production build.
- Homepage loads on desktop and mobile.
- Images and SVG brand assets load.
- Header links, mobile menu, Call Now, WhatsApp, and contact form actions work.
- `robots.txt` and `sitemap.xml` load on the production domain.
- `NEXT_PUBLIC_SITE_URL` is updated when the final custom domain is connected.
