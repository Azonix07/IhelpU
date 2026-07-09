# I Help You Online Kendram — Next.js Frontend

A modern, interactive Next.js 14 frontend for the Kodungallur-based service center, with online service requests, real-time tracking, and an interactive KL-47 fancy number booking tool.

## Highlights

- **Interactive Number Plate Designer** — KL-47 (Kodungallur RTO) with vehicle type, series, number, size, style, color, and live availability check based on the latest issued series.
- **Online Service Requests** — Insurance quotes, ticket booking, document requests, bill payments, and fancy number booking (KL-47). Every request creates a tracking ID and emails the admin.
- **Real-time tracking** — Customers can paste a request ID and see exactly where their request is in the pipeline.
- **Modern design** — Glassmorphism, smooth Framer Motion animations, dark mode, gradient hero, floating preview cards, animated counters, marquee testimonials.
- **MongoDB + Mongoose** — Full data models for users, service requests, number plates, and bookings.
- **Email integration** — Admin gets every request via Nodemailer / SMTP.

## Stack

- **Next.js 14** (App Router, Server Components where possible)
- **TypeScript** strict mode
- **Tailwind CSS** + custom design tokens
- **Framer Motion** for animations
- **MongoDB + Mongoose** for persistence
- **Nodemailer** for admin email notifications
- **Sonner** for toast notifications
- **next-themes** for light/dark mode
- **Lucide React** for icons
- **React Hook Form + Zod** (installed, ready for wire-up)

## Getting started

### 1. Install dependencies

```bash
cd ihelpyou-next
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in:

```env
# MongoDB — local or Atlas
MONGODB_URI=mongodb://localhost:27017/ihelpyou

# Email — Gmail with App Password works
ADMIN_EMAIL=ihelpyoukdr@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password
```

> **Tip for Gmail:** generate an *App Password* in your Google Account → Security → 2-Step Verification → App passwords. Use that, not your normal password.

### 3. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Project structure

```
ihelpyou-next/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx            # Root layout (header, footer, providers)
│   ├── page.tsx              # Home page
│   ├── about/                # About page
│   ├── services/             # Services catalog
│   ├── tour-packages/        # Tour packages
│   ├── contact/              # Contact form + map
│   ├── online-services/      # Online request hub
│   │   ├── number-plate/     # Interactive HSRP designer
│   │   ├── insurance-quote/  # Insurance request form
│   │   ├── ticket-booking/   # Flight/bus booking form
│   │   ├── document-request/ # Government docs
│   │   └── bill-payment/     # Bill payments
│   ├── track/                # Track-by-ID page
│   ├── login/ signup/        # Auth placeholders
│   ├── dashboard/            # Customer dashboard placeholder
│   └── api/                  # API routes
│       ├── requests/         # POST: submit new request
│       ├── track/            # GET: look up by ID
│       ├── contact/          # POST: contact form
│       └── number-plate/availability/  # GET: live check
├── components/
│   ├── layout/               # Header, Footer, WhatsAppFloat, ThemeToggle
│   ├── home/                 # Hero, Trust bar, Services grid, etc.
│   ├── services/             # RequestForm (shared smart form)
│   ├── plate/                # NumberPlate, PlateDesigner
│   ├── ui/                   # SectionHeader, PageHero
│   └── providers.tsx         # Theme + Toaster providers
├── lib/
│   ├── mongodb.ts            # Mongoose connection (with global cache)
│   ├── mail.ts               # Nodemailer transport
│   ├── utils.ts              # cn, formatINR, generateRequestId
│   ├── models/               # User, ServiceRequest, NumberPlate, Booking
│   └── data/
│       ├── services.ts       # Service catalog (single source of truth)
│       └── rto.ts            # KL-47 RTO logic (series, availability, fancy)
├── public/images/            # Static assets
├── tailwind.config.ts        # Custom theme + animations
└── globals.css               # Design tokens, plate styles, components
```

## Number plate logic — how it works

`lib/data/rto.ts` is the single source of truth. It knows:

- **KL-47 = Kodungallur RTO** (Thrissur district)
- For each vehicle type (two-wheeler, four-wheeler, commercial, taxi):
  - The **closed series** (already exhausted, can't be re-issued)
  - The **active series** (currently being issued)
  - The **latest issued number** in that active series
- **Fancy number tiers** (single digits, palindromes, repeats — with prices)

When a user types a number, `checkAvailability()` returns one of:

- ✅ **Available** — number is in the active series, above the latest issued
- 🟡 **Premium / Fancy** — available but requires a reservation fee
- ❌ **Old series** — closed, can't be re-issued
- ❌ **Taken** — already allotted (≤ latest issued)
- ❌ **Wrong active series** — must be in the current letter
- ❌ **Invalid format** — series or number doesn't match the regex

**Important:** the "latest issued" data is currently *simulated* — realistic for May 2026 but not pulled live from Parivahan. To wire to a real source, replace `lib/data/rto.ts → currentSeries` with an API call.

## What's already working

- ✅ Every page renders, mobile responsive, dark mode supported
- ✅ Number plate designer is fully interactive — live preview, availability check, suggest next number
- ✅ All request flows submit to `/api/requests` and generate tracking IDs
- ✅ Tracking page (`/track`) fetches from MongoDB; falls back to demo data in dev if DB isn't connected
- ✅ Contact form → admin email
- ✅ Dark mode persists, smooth animations everywhere

## What's left for the next session (backend polish)

The frontend, API routes, and DB models are all in place. The pending work:

### 1. Authentication (Login / Signup pages exist as UI shells)
- Wire up **NextAuth.js** or **Iron Session** for customer accounts
- Hash passwords with **bcrypt** before saving
- JWT or cookie-based session
- Protect `/dashboard` and `/admin`

### 2. Admin dashboard
- `/admin` route — list all requests, filter by status, update status, assign staff
- Pull data from MongoDB
- Send WhatsApp/email notifications on status updates

### 3. WhatsApp integration
- Use the **WhatsApp Business Cloud API** (Meta) to auto-message customers when their status changes
- Templates for "Received", "In progress", "Ready for pickup"

### 4. Payments (optional)
- **Razorpay** integration for online payments (esp. fancy number reservations, bill payments)
- Store payment status in `Booking` model

### 5. File uploads
- Allow customers to upload Aadhaar, photo, RC etc. with their requests
- Use **UploadThing**, **Cloudinary**, or S3
- Save references in `ServiceRequest.data`

### 6. Live RTO data (optional)
- Replace `currentSeries` in `lib/data/rto.ts` with a Parivahan / VAHAN API call (or scraper) so the latest-issued numbers stay accurate.

### 7. Production checklist
- Set up MongoDB Atlas
- Add a real **Google Maps embed** (the current one uses a generic Kodungallur pin)
- Replace placeholder images with real shop photos
- Set up domain, SSL, and Vercel deployment
- Add OG image
- Add Plausible / Google Analytics

## Deployment

This deploys cleanly to **Vercel**:

```bash
npx vercel --prod
```

Set the env vars on the Vercel dashboard:
- `MONGODB_URI`
- `ADMIN_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- `NEXT_PUBLIC_SITE_URL` = your production URL
- `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP`

## License

Private — internal use for I Help You Online Kendram only.
# IhelpU
