# Sabi Wallet Landing Page

The marketing site for **Sabi Wallet**, a non-custodial Bitcoin and Lightning wallet built in Nigeria. Naira-first balance, instant Lightning payments, VTU & bills, and proper seed phrase backup. Your keys, your coins.

> **Download status:** Sabi is available now as an Android APK from [GitHub Releases](https://github.com/auwalrg8/Sabi/releases/latest). Google Play and App Store versions are coming soon.

![Sabi Wallet landing page hero](docs/screenshots/home-hero.png)

## Screenshots

| Naira ↔ sats | Seed phrase backup |
|---|---|
| ![Interactive Naira to sats balance](docs/screenshots/naira-sats.png) | ![Seed phrase backup flow](docs/screenshots/seed-backup.png) |

| Self-custody | Inside the app |
|---|---|
| ![Self-custody statement](docs/screenshots/self-custody.png) | ![App screens and feature grid](docs/screenshots/showcase.png) |

| Ecash (beta) | |
|---|---|
| ![Ecash section with the mint picker](docs/screenshots/ecash.png) | |

| Mobile | About page |
|---|---|
| <img src="docs/screenshots/mobile-hero.png" alt="Mobile hero" width="300" /> | ![About page](docs/screenshots/about.png) |

## Tech stack

- **React 18** + **Vite 5**
- **React Router 6**: client-side routing; secondary pages are lazy-loaded
- **Framer Motion**: scroll reveals and UI interactions (respects `prefers-reduced-motion`)
- **Netlify**: hosting, SPA redirects, and a serverless function for the contact form
- Plain CSS with design tokens in `src/index.css` (no CSS framework)

## Getting started

Requires Node.js 20+ and npm 10+.

```bash
git clone https://github.com/auwalabubakarrg/Sabi-wallet-Landing-page.git
cd Sabi-wallet-Landing-page
npm install
npm run dev        # http://localhost:5173/
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint (zero warnings allowed) |

## Project structure

```
├── assets/images/             # Logo (imported by components)
├── docs/
│   ├── backend-integration.md
│   └── screenshots/           # Images used in this README
├── netlify/functions/
│   └── contact.js             # Contact form → Resend email
├── public/                    # Copied as-is (favicon)
├── src/
│   ├── config/site.js         # ⭐ Download links, store status, socials
│   ├── components/
│   │   ├── site/              # SiteHeader, SiteFooter, DownloadCta (every page)
│   │   ├── landing/           # One component per homepage section
│   │   ├── phone/             # CSS-drawn phone frame + wallet UI mockups
│   │   └── icons.jsx          # Inline SVG icon set
│   ├── pages/                 # NewLandingPage (/), About, Contact, Terms, Privacy
│   ├── App.jsx                # Routes, shared layout, scroll handling
│   └── index.css              # Design tokens and global styles
├── index.html
└── netlify.toml
```

## Common changes

### When Google Play or the App Store goes live

Edit `src/config/site.js`. Set `available: true` (and the `url` for the App Store) on the store that launched, then update `DOWNLOAD_NOTE`. Every download button, badge and footer line on the site reads from this file.

### Homepage sections

`src/pages/NewLandingPage.jsx` puts the page together:

Hero → Naira ↔ sats → Lightning → Seed phrase backup → VTU & Bills → USSD (coming soon) → Self-custody → Showcase → FAQ → Final CTA

Most feature sections use the reusable `FeatureSection` component (headline lines, body, bullet points and a visual), so adding or removing one is a single block. FAQ entries live in `src/components/landing/Faq.jsx`.

### Wallet mockups

The phone screens are built with HTML and CSS, not images, so they stay sharp at any size and add no image weight. They live in `src/components/phone/screens.jsx`, with shared sample data (the illustrative ₦/sat rate and the example seed words) in `mockData.js`. Set the CSS variable `--s` on any parent element to scale a phone.

### Design tokens

Colours, type scale, spacing and radii are CSS variables at the top of `src/index.css`. The accent colour is Bitcoin orange `#F7931A` on a `#0B0B16` background, with Inter / Inter Tight loaded from Google Fonts.

## Contact form and environment variables

The contact form posts to a Netlify Function (`/api/contact`), which sends email through [Resend](https://resend.com).

| Variable | Where | Purpose |
|---|---|---|
| `RESEND_API_KEY` | Netlify → Site settings → Environment variables | Resend API key used by `netlify/functions/contact.js` |
| `VITE_ENABLE_API_MOCKS` | local `.env.local` (optional) | Set to `true` to mock API calls during `npm run dev` |

Never commit real keys. Keep local values in `.env.local`, which git ignores. The contact form only sends from a deployed site or under `netlify dev`; plain `npm run dev` does not run the function. See [docs/backend-integration.md](docs/backend-integration.md) for the payload contract.

## Deployment

Netlify builds with `npm run build` and publishes `dist/` (see `netlify.toml`). That file also routes `/api/*` to Netlify Functions and falls back to `index.html` for client-side routes.

## Updating the screenshots

Run `npm run dev`, then capture at a 1440×900 viewport (390×844 for mobile) and save the images to `docs/screenshots/` with the same file names. Sections reveal as they scroll into view, so scroll the page through once before taking a section capture.

## Contributing

Pull requests are welcome. Please run `npm run lint` and `npm run build` before opening one.

## License

Sabi Wallet is open source under the MIT License.
