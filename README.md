# WizarTech Solutions

Production website for WizarTech Solutions — Nairobi's trusted technology partner.
Built with Next.js (App Router), plain external CSS, React Icons, and Supabase.

## Stack
- **Next.js** (App Router) with API routes for the backend (no separate server).
- **External CSS** — `app/globals.css` (tokens + base) and `app/components.css` (all components).
- **React Icons** (`react-icons/fa6`) — no emojis anywhere.
- **Supabase** — stores contact messages and service requests.
- Deploy the frontend + API routes on **Vercel**.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Supabase project, then run `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and fill in your Supabase keys:
   ```bash
   cp .env.example .env.local
   ```
4. Run locally:
   ```bash
   npm run dev
   ```

## Assets
- Logo: `public/logos/wizartech-logo.jpeg`
- Hero background: `public/images/hero-bg.jpg` (swap for your own photo, keep the name or update `.hero__bg` in `components.css`)
- Add product/gallery images to `public/images/`

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add the three environment variables from `.env.example` in the Vercel project settings.
4. Deploy. API routes (`/api/contact`, `/api/orders`) run as serverless functions automatically.

## Contact details (wired in)
- Phone: +254 718 959 781
- Email: wizartechsolutions@gmail.com
- WhatsApp: floating button + inline links
# wizartech-solutions
