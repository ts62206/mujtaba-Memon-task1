# LedgerPro — Performance & Accessibility Handover

Responsive LedgerPro services SPA with client-side navigation, persistent light/dark theme, service filters, keyboard support and a Vite production build.

## Local setup

Requires Node.js 20 or newer.

```bash
cd ledgerpro-services
npm install
npm run dev
```

Vite prints a local URL (normally http://localhost:5173). Create and preview a production build with:

```bash
npm run build
npm run preview
```

Run quality checks: `npm test` and `npm run check`.

## Architecture and performance

- Vite builds the site into `dist/`; router and theme utilities are loaded as separate dynamic imports from `src/main.js`.
- The current page uses CSS-generated illustrations and has no raster image assets. There are therefore no raster files to convert to WebP and no image elements to receive `srcset`/`sizes` or IntersectionObserver lazy-loading. If photography is added later, use WebP/AVIF, responsive width-descriptor srcsets, accurate sizes, explicit dimensions, and native `loading="lazy"` for below-the-fold images.
- Fonts are requested from Google Fonts; consider self-hosting licensed subsets for stricter offline performance/privacy.
- Keyboard users get a skip link and visible focus ring. Navigation, theme and filter controls expose accessible names/state. Reduced-motion preferences are respected.

## Lighthouse before/after

A valid comparison requires Lighthouse runs against both the pre-optimisation and final versions under identical mobile throttling/device settings. JSON reports and screenshots are not fabricated. To capture the final production preview:

1. Run `npm run build`.
2. Run `npm run preview` in one terminal.
3. Run `npx lighthouse http://localhost:4173 --form-factor=mobile --throttling-method=simulate --output=json --output-path=./reports/lighthouse-after.json`.
4. Repeat against the baseline commit and save as `reports/lighthouse-before.json`.

Record Performance, Accessibility, Best Practices, SEO, LCP, CLS and TBT from both reports. Target mobile Performance/Accessibility 90+ and sub-2-second load under slow-3G; these are targets, not verified measurements.

## Netlify deployment

The checked-in `netlify.toml` uses base directory `ledgerpro-services`, build command `npm run build`, and publish directory `dist`. Import this GitHub repository into Netlify and enable continuous deployment from `main`. Netlify account authorization is required to publish the live site and obtain its public URL.

## CI and maintenance

GitHub Actions should run dependency installation, Jest, project checks and the Vite production build on pull requests and pushes to main. For releases, test both themes, keyboard navigation, responsive layouts and a mobile Lighthouse audit before publishing.
