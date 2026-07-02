# Annhurst Transport Services — Coming Soon

A responsive coming soon page for the Annhurst Transport Services staff portal upgrade. Built with Vite, React, TypeScript, Tailwind CSS, ShadCN UI, Tabler Icons, and Apple-style adaptive liquid glass effects.

## Features

- Adaptive refractive liquid glass UI with 3D tilt interactions
- Animated canvas background with brand-aligned crimson accents
- Staff-focused messaging and upgrade progress indicators
- Fully responsive layout for mobile, tablet, and desktop
- GitHub Actions FTP deployment workflow

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment (FTP via GitHub Actions)

1. Push this repository to GitHub.
2. Add the following repository secrets:
   - `FTP_SERVER` — your FTP host (e.g. `ftp.example.com`)
   - `FTP_USERNAME` — FTP username
   - `FTP_PASSWORD` — FTP password
   - `FTP_SERVER_DIR` — optional remote directory (defaults to `/`)
3. Push to the `main` branch or run the workflow manually.

The workflow builds the Vite app and uploads the `dist/` folder to your FTP server.

## Brand Assets

Logo files are stored in `logo/` and copied to `public/` for the site:

- `public/logo-full.png` — full ATS wordmark
- `public/logo-icon.png` — icon mark for favicon and header

## Notes

This repository is intentionally scoped as a temporary coming soon page. When the full staff portal upgrade is ready in your main application repository, redeploy from that repo and replace this page.
