# LedgerPro — Services Gallery

A responsive professional-services landing page built with semantic HTML, CSS Grid and vanilla JavaScript.

## Features

- Responsive desktop, tablet and mobile layouts
- Services grid with Tax, Audit and Consulting categories
- Accessible filter buttons (`aria-pressed`) and live result announcements
- Mobile navigation toggle
- Reduced-motion support
- GitHub Actions validation and GitHub Pages deployment workflows

## Run locally

No build tool or dependencies are required.

1. Download or clone this repository.
2. Open `index.html` in your browser.

Optional local server:

```bash
npx serve .
```

## Validate

Requires Node.js 20 or newer:

```bash
npm run check
```

## Create the GitHub repository

Create a new **public** repository named `ledgerpro-services` on GitHub (do not initialize it with a README, license or `.gitignore` if you already have this project folder), then run:

```bash
git init
git add .
git commit -m "Build LedgerPro responsive services gallery"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ledgerpro-services.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Enable GitHub Pages

After pushing:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. The `Deploy LedgerPro to GitHub Pages` workflow will publish the site after a push to `main`.

The CI workflow also runs on pull requests targeting `main`.
