# Nivetha Web Studio: Website

React + Vite site with a Vercel serverless enquiry endpoint.

## Folder structure
```
nivetha-web-studio/
├── api/enquiry.js            # secure enquiry endpoint (Vercel serverless, sends email via Resend)
├── public/favicon.svg
├── src/
│   ├── data/siteConfig.js    # ALL editable text, prices, services, contact details
│   ├── components/           # Navbar, Hero, About, Services, Pricing, Portfolio, Process, FAQ, Contact, Footer
│   ├── App.jsx  main.jsx  styles.css
├── index.html                # SEO title, description, Open Graph
├── .env.example  .gitignore  package.json  vite.config.js
```

## Setup
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```
Edit `src/data/siteConfig.js` to change copy, prices and services. Replace `email` and `whatsappNumber` under `contact` with your real details. Add your photo at `public/nivetha.jpg` and set `about.photo: "/nivetha.jpg"`.

## Enquiry form (no fake success)
The form posts to `/api/enquiry`. If the backend is missing or fails, the user sees an error and is pointed to WhatsApp/email; success is shown **only** when the email was really sent.
Plain `npm run dev` does not run `/api`. To test the form locally use `npx vercel dev` (after `npm i -g vercel`).

Protections: server-side validation and length limits, HTML escaping, hidden honeypot field, minimum-time check, per-IP rate limit, origin check (`ALLOWED_ORIGIN`). For stricter bot protection, add Cloudflare Turnstile later.

## Environment variables
Copy `.env.example` to `.env.local` for local runs; add the same in Vercel → Project → Settings → Environment Variables.

| Name | Purpose |
|---|---|
| `RESEND_API_KEY` | API key from resend.com (free tier available) |
| `ENQUIRY_TO_EMAIL` | Inbox that receives enquiries |
| `ENQUIRY_FROM_EMAIL` | Verified sender, e.g. `Nivetha Web Studio <onboarding@resend.dev>` for testing |
| `ALLOWED_ORIGIN` | Your live site URL, e.g. `https://yourdomain.com` |

Never commit `.env` files (already in `.gitignore`).

## Deploy: GitHub + Vercel
1. `git init && git add . && git commit -m "Initial site"`
2. Create an empty GitHub repo, then `git remote add origin <url> && git push -u origin main`
3. vercel.com → Add New → Project → import the repo (Vite is auto-detected: build `npm run build`, output `dist`).
4. Add the environment variables above, then Deploy.
5. Set `ALLOWED_ORIGIN` to the final URL and redeploy. Add your custom domain under Settings → Domains.
6. Submit a real test enquiry on the live site and confirm the email arrives.

## Mobile testing checklist
- [ ] Menu opens/closes; closes on link tap and Escape; page does not scroll sideways
- [ ] Hero text and 3 buttons wrap cleanly at 320px, 375px, 414px
- [ ] Service/pricing/demo cards stack to one column; no clipped text
- [ ] Enquire buttons scroll to the form and pre-fill type/requirements
- [ ] Form: keyboard type is right (email, tel); errors show and focus moves; all tap targets ≥ 44px
- [ ] Submit with backend off shows an error (not success); with backend on, email arrives
- [ ] WhatsApp and email buttons open the correct app
- [ ] FAQ opens with keyboard (Tab, Enter/Space)
- [ ] Tab through the whole page: visible focus ring everywhere
- [ ] Lighthouse mobile: Performance, Accessibility, SEO all 90+
- [ ] Test Chrome Android, Safari iOS, and a landscape view
