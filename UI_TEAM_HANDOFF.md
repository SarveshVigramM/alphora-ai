# ALPHORAA AI INNOVATIONS — UI Team Frontend Handoff

This package contains the **public-facing frontend only** for UI/UX review and animation work.

## Included
- React + TypeScript + Vite application source
- Public website pages, reusable components, styles, motion components and assets
- Public content/data used to render the website
- Package manifest and lockfile

## Deliberately excluded
- Cloudflare Worker/backend source
- Database schema and database contents
- Google Apps Script integration source
- Admin dashboard and admin-only components
- Wrangler deployment configuration
- Secrets, credentials, production environment files and lead/customer records

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually `http://localhost:3000`).

## Important notes for the UI team
- Work on the public website UI, responsive layouts, transitions, scroll effects and animations.
- Do not add API secrets, database credentials, admin credentials or production tokens to frontend code.
- Do not commit `.env` files or private backend files into this package.
- The contact and testimonial forms are frontend interfaces that call an API endpoint configured through `VITE_API_BASE_URL`. This handoff does not contain the backend or its credentials, so live submissions are not enabled unless the project owner configures a separate development API.
- `VITE_TURNSTILE_SITE_KEY` is a public site key (not a secret), but leave it unset unless the project owner provides a development configuration.
- The `/admin` route is intentionally removed from this UI handoff.

## Returning changes
Please return only the updated frontend source and assets. The project owner will review and merge the changes into the production repository and reconnect the backend separately.
