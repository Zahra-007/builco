# BuildCo Construction Website

A professional Next.js 14 website for a construction and land development company.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/                    # All pages (Next.js App Router)
│   ├── page.tsx            # Homepage
│   ├── about/
│   ├── services/
│   ├── projects/
│   ├── testimonials/
│   ├── contact/
│   ├── mission-vision/
│   ├── faq/
│   ├── blog/
│   ├── privacy-policy/
│   └── terms-conditions/
├── components/
│   ├── layout/             # Navbar, Footer
│   └── sections/           # Homepage sections
├── data/
│   └── content.ts          # ← ALL site content lives here
└── app/globals.css         # Tailwind + global styles
```

## Updating Content

**All content is centralized in `src/data/content.ts`.**

To update:
- Company info → edit `siteConfig`
- Services → edit `services` array
- Projects → edit `projects` array
- Testimonials → edit `testimonials` array
- FAQs → edit `faqs` array
- Nav links → edit `navLinks` array

## Customization

### Colors (tailwind.config.js)
```
brand-gold:    #C9A84C  (accent / CTA)
brand-dark:    #1A1A1A  (backgrounds)
brand-charcoal:#2C2C2C  (dark sections)
brand-steel:   #4A5568  (body text)
brand-light:   #F7F5F0  (light sections)
```

### Fonts
- **Display:** Playfair Display (headings)
- **Body:** Inter (text)
Change in `globals.css` Google Fonts import.

## Deploying to GoDaddy

GoDaddy supports Node.js hosting. Steps:
1. `npm run build`
2. Upload the `.next/`, `public/`, `package.json`, and `next.config.js` files
3. Set start command to `npm start`
4. Alternatively, deploy to **Vercel** (free) and point GoDaddy domain there — much easier!

## Adding a CMS (Optional)

When the client wants to edit content themselves, add **Sanity CMS**:
```bash
npm create sanity@latest
```
Then replace the static data in `content.ts` with Sanity API calls.

## Contact Form

The contact form in `/app/contact/page.tsx` needs a backend service.
Options:
- **Resend** (recommended, free tier)
- **Formspree** (no-code, free)
- **EmailJS** (client-side)
- **Next.js API route** + Nodemailer
