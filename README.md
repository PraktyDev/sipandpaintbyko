# Sip & Paint by KO

Next.js (App Router) site for Sip & Paint by KO, Abuja.

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com choose **Add New > Project**, import the repo, and click **Deploy**. No settings needed.
3. Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://sipandpaintbyko.com`) once you have a custom domain.

## Where to edit things
- **Prices, menus, inclusions, WhatsApp number:** `lib/packages.js`
- **Photos:** replace files in `public/images/` (same names), or change the paths at the top of `app/globals.css`
- **Colours and fonts:** CSS variables at the top of `app/globals.css`; fonts are set in `app/layout.js`
- **Logo:** swap the wordmark in `components/Nav.jsx` and `components/Footer.jsx` for an `<img>`
- **Copy:** each section is one file in `components/`
- **Items marked [confirm with KO]:** `components/Faq.jsx` and comments in `lib/packages.js`
