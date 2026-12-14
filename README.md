# bdeltech

React + TypeScript + Vite website with React Router.

## Development

Use Node 24 (the installed version is recorded in `.nvmrc`).

```bash
nvm use
npm install
npm run dev
```

```bash
npm run build
npm run lint
```

## Contact email

The contact form posts to `api/contact.ts`, a Vercel serverless function that sends through Resend. Add these environment variables in Vercel Project Settings for Preview and Production:

- `RESEND_API_KEY`: your Resend API key
- `RESEND_FROM_EMAIL`: a sender address from a domain verified in Resend
- `CONTACT_EMAIL`: the inbox that receives contact submissions (defaults to `contact@bdeltech.com`)

Copy `.env.example` to `.env.local` for local development. Keep the Resend API key server-side and never add it to `VITE_` variables.

## Structure

- `src/assets`: images and other imported assets
- `src/components/layout`: shared header, footer, and page layout
- `src/components/ui`: reusable interface components
- `src/components/home`: home page sections
- `src/pages`: Home, About, Services, Solutions, Industries, Work, Insights, Careers, Contact, and Not Found
- `src/routes/AppRoutes.tsx` and `src/routes/publicPages.ts`: public routes and their page metadata
- `src/seo`: shared search, social and structured metadata
- `src/data`: navigation and page content
- `src/hooks`: reusable React hooks
- `src/styles`: global and layout styles

Routes: `/`, `/about`, `/services`, `/solutions`, `/industries`, `/work`, `/insights`, `/careers`, and `/contact`; unmatched paths display the Not Found page. Pages implement the supplied Figma designs with responsive layouts and shared navigation.

The Contact form validates input and posts to the Vercel function. Insights includes category filtering and article previews. Full article content and newsletter delivery are pending. Careers supports role selection and links applications to Contact.

## SEO and Vercel deployment

`npm run build` type-checks the project, builds the Vite client, then prerenders the existing React pages and a branded `404.html` into `dist`. React hydrates the generated pages and updates metadata during navigation. Vercel serves extensionless URLs from those files and routes `/api/contact` to the function.

`siteUrl` in `src/seo/metadata.ts` sets `https://www.bdeltech.com` as the canonical origin for client and prerendered metadata, social previews, structured data and sitemap generation. Keep the sitemap URL in `public/robots.txt` on the same origin. Vite serves CSS, JavaScript, fonts and page images through origin-relative paths.

Update titles and descriptions in `src/routes/publicPages.ts`. AI & Automation and the other service offerings use anchors on `/services`. Case Studies uses `/work`. When the public route list changes, run `npm run sitemap` and commit `public/sitemap.xml` with the route changes. The build checks that the sitemap matches the route list. Vite includes it, `robots.txt`, the favicon and the social image in `dist`.

1. Vercel Project Settings → Domains manages host redirects. `bdeltech.com` redirects with HTTP 308 to `https://www.bdeltech.com`. Both `www.bdeltech.com` and `bdeltech.vercel.app` serve Production. Application routing in `vercel.json` handles clean URLs and trailing slashes.
2. Deploy using `npm run build` with output directory `dist`. On `www.bdeltech.com`, verify a public page returns HTTP 200 with page-specific metadata, its `/assets/` CSS and JS return HTTP 200 directly with the expected content types, and an unknown page returns HTTP 404. Verify that the matching apex URLs redirect once to `www`.
3. Verify `/robots.txt` and `/sitemap.xml` on `www.bdeltech.com` and submit the sitemap in Google Search Console. Send a test enquiry to verify live Resend delivery. Use a fresh browser profile for verification after a permanent redirect change to avoid cached redirects from an older deployment.

## Verification

- On 2026-12-14, live `curl` GETs for the deployed CSS and JS reproduced a 308 loop between `www` and the apex, including with cache-busting queries. The same assets returned HTTP 200 directly on `bdeltech.vercel.app`.
- After removing the application redirect, `npm run sitemap`, `npm run build` and `npm run lint` passed on Node 24.11.0. All nine pages and the 404 output referenced the generated CSS and JS under `/assets/`. Local preview served both bundles directly with HTTP 200 and the expected MIME types. The compiled CSS checksum matched the pre-fix build. Canonical URLs, social metadata, structured data and crawl files used `www`.
- The contact handler passed local validation and a successful submission with a mocked Resend request. Live verification of the redirect fix is pending deployment.
- `npm run build` and `npm run lint` passed on Node 24.11.0. `xmllint` validated both sitemap copies, and `cmp` confirmed both crawl files matched the production output.
- Inspected all nine prerendered pages and the 404 output for metadata, H1s, JSON-LD, internal links and local assets.
- Chrome verified direct routes without JavaScript and hydration, keyboard navigation, metadata updates, and a mocked contact POST at 1440px and 390px. The contact handler passed local checks for unsupported methods, missing configuration and invalid bodies. Hosted redirects, HTTP 404 behavior and live Resend delivery still need deployment verification.
