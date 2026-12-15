# TTJ Neat Pro

A modern, editorial-style marketing site for **TTJ Neat Pro** — a thoughtful home and office cleaning company based in Bellevue, Washington and serving Seattle and the Eastside. Built with Next.js 16 (App Router), React 19, TypeScript, and hand-written CSS.

> **Where cleaning meets care.**

## Preview

![TTJ Neat Pro desktop homepage](preview/home-desktop.png)

More screenshots are in [`preview/`](preview): desktop home, services, and contact, plus mobile home and contact.

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build    # production build
npm run start    # serve the production build
npm run typecheck
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, services, trust, process, reviews, green promise, FAQ |
| `/services` | All services with a comparison table |
| `/services/[slug]` | Six statically generated service detail pages |
| `/about` | Story, values, team, and service standards |
| `/green-living` | Eco philosophy, product standards, and green FAQs |
| `/contact` | Three-step quote request, contact cards, service area, FAQs |
| `/privacy`, `/terms` | Starter legal pages |
| `/credits` | Unsplash photography and open-source credits |
| `/sitemap.xml`, `/robots.txt` | Generated SEO routes |

## Editing content

Most copy, services, FAQs, testimonials, service areas, and contact details live in **`lib/site.ts`**. Update the object at the top of that file to change the brand details everywhere.

- **Configured contact:** (425) 247-5341 · ttjproneatcare@gmail.com · 5900 119th Avenue SE, Bellevue, WA 98006
- **Pricing:** intentionally unpublished. Clients build a personalized quote on the contact page instead of choosing from fixed packages.
- The production domain in `lib/site.ts` is still a placeholder until the live domain is connected. Social links are also placeholders.
- Quote estimates, review counts, ratings, and testimonials are **sample content** for presentation. Replace them with verified business information before launch.
- Photos are representative stock photos from Unsplash, not photos of actual clients’ homes or team members. See `/credits`.
- Roboto is self-hosted from Google Fonts in `public/fonts/roboto-latin.woff2`.

## Forms

The quote form is a fully functional front-end experience: it validates each step, estimates a starting range, handles errors, and shows a confirmation state. It is **not connected to a backend yet**.

Before launch, point the submit handler in `components/quote-form.tsx` at your preferred form endpoint, CRM, email service, or server action. The confirmation screen can stay as-is.

## Visual system

- **Typeface:** Roboto (self-hosted variable font, Google Fonts)
- **Palette:** deep teal/navy, aquamarine, neon ice, sky aqua, and soft mint/ice tints
- **Imagery:** Unsplash License
- **Icons:** [Lucide](https://lucide.dev)
- **CSS:** `app/globals.css` — tokens at the top, shared components in the middle, responsive rules at the bottom

## Accessibility & behavior

- Semantic headings, landmarks, skip link, visible focus states, and reduced-motion support
- Keyboard-accessible navigation with an Escape-closable dropdown and a focus-trapped mobile menu
- Accordions use native `<details>` elements
- Responsive layouts from 320px up
- The comparison table scrolls horizontally on small screens with a swipe hint
- `prefers-reduced-motion` disables non-essential movement

## Deploy

### Vercel (primary)

Deploys cleanly to Vercel or any Node host that supports Next.js. Set `site.url` in `lib/site.ts` to your production domain before deploying, then update the Open Graph image if desired.

### GitHub Pages (static alternative)

The site is also published to GitHub Pages at **[https://aleemgraphy.github.io/ttjproclean-/](https://aleemgraphy.github.io/ttjproclean-/)**.

Every push to `main` runs [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), which builds a static export and deploys it. When `GITHUB_PAGES=true`:

- Next.js switches to `output: "export"` with `basePath: "/ttjproclean-"` and `trailingSlash: true`
- Images use a small custom loader so their URLs include the repository base path
- All marketing pages are pre-rendered; the contact form still handles service preselection and quote estimates in the browser

To recreate the static export locally:

```powershell
$env:GITHUB_PAGES = "true"
npm run build
```

The output is written to `out/`. GitHub Pages is a static mirror only, so form submissions still require your chosen backend endpoint.

## Photo credits

All photography is used under the Unsplash License. Full attribution is available at `/credits` and in `app/credits/page.tsx`.
