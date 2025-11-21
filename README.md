# MedBill Buster - Medical Bill Negotiation Tool

A Next.js application that helps patients analyze and negotiate their medical bills using publicly available Medicare reference data.

## Overview

MedBill Buster allows users to:
1. Upload a medical bill (PDF or image)
2. Review and edit extracted line items
3. See an analysis comparing charges to Medicare rates
4. Pay $99 to download a complete negotiation packet with:
   - Detailed line-by-line analysis
   - Draft negotiation letter
   - Phone call script

**Important:** This tool does NOT provide legal or medical advice. It provides informational tools based on public data.

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Storage:** Supabase Storage
- **Payments:** Stripe
- **AI/OCR:** Abstracted (mock implementation for MVP)

## Prerequisites

- Node.js 18+ and npm
- Supabase account and project
- Stripe account
- (Optional) AI/LLM API keys for production

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd medbill-buster
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the database migration:
   - Go to the SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
   - Run the migration
3. Create storage buckets:
   - Create a bucket named `bills` for uploaded bills
   - Create a bucket named `packets` for generated packets
   - Set appropriate access policies (private by default is fine for MVP)

### 4. Set Up Stripe

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the Stripe Dashboard
3. Set up a webhook endpoint:
   - In Stripe Dashboard → Developers → Webhooks
   - Add endpoint: `https://your-domain.com/api/payments/webhook`
   - Select events: `checkout.session.completed`, `checkout.session.expired`
   - Copy the webhook secret

### 5. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your actual values:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# App
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 6. Add Medicare Reference Data

Create the file `data/medicare_fees.csv` with the following format:

```csv
code,description,allowed_amount
99284,Emergency Department Visit Level 4,279.74
70450,CT Scan Head without Contrast,347.89
85025,Complete Blood Count,13.72
71046,Chest X-Ray 2 Views,58.34
96374,IV Push Single Drug,60.92
...
```

You can obtain Medicare fee schedules from:
- [CMS Physician Fee Schedule](https://www.cms.gov/medicare/physician-fee-schedule/search)
- [CMS Clinical Laboratory Fee Schedule](https://www.cms.gov/medicare/payment/fee-schedules/clinical-laboratory-fee-schedule-clfs)

### 7. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
medbill-buster/
├── app/                          # Next.js App Router pages
│   ├── api/                      # API routes
│   │   ├── bills/               # Bill management endpoints
│   │   ├── payments/            # Payment endpoints
│   │   └── packets/             # Packet download
│   ├── upload/                  # Upload page
│   ├── review/[billId]/         # Review/edit page
│   ├── analysis/[billId]/       # Analysis preview (paywall)
│   ├── packet/[billId]/         # Packet download page
│   ├── how-it-works/            # Static pages
│   ├── privacy/
│   ├── disclaimer/
│   └── page.tsx                 # Landing page
├── components/                   # Reusable React components
├── lib/                         # Core business logic
│   ├── types/                   # TypeScript types
│   ├── ai.ts                    # AI/OCR abstraction
│   ├── analyzeBill.ts           # Bill analysis logic
│   ├── medicarePricing.ts       # Medicare data loader
│   ├── packetGenerator.ts       # PDF packet generation
│   ├── db.ts                    # Database helpers
│   └── supabase.ts              # Supabase client
├── data/
│   └── medicare_fees.csv        # Medicare reference data
├── supabase/
│   └── migrations/              # Database migrations
└── public/                      # Static assets
```

## Key Features

### 1. File Upload & Parsing
- Accepts PDF and image files
- AI-powered OCR and extraction (mock for MVP)
- Editable line items

### 2. Bill Analysis
- Compares each charge to Medicare allowed amounts
- Calculates overcharge ratios
- Flags items >3× Medicare rate
- Estimates fair pricing range

### 3. Payment Flow
- Stripe Checkout integration
- One-time $99 payment
- Webhook handling for payment completion

### 4. Negotiation Packet
- PDF generation (HTML for MVP)
- Includes detailed analysis, letter, and script
- Downloadable and emailable

## MVP Limitations & TODOs

### Current Mock Implementations

1. **OCR/Parsing (`lib/ai.ts`)**
   - Currently returns mock data
   - TODO: Integrate real OCR (Tesseract, Google Vision, etc.)
   - TODO: Integrate LLM for parsing (GPT-4, Claude, etc.)
   - See comments in `lib/ai.ts` for integration examples

2. **PDF Generation (`lib/packetGenerator.ts`)**
   - Currently generates HTML only
   - TODO: Add Puppeteer or jsPDF for real PDF generation
   - See comments in `lib/packetGenerator.ts`

3. **Medicare Data**
   - Using static CSV file
   - TODO: Load from database or API
   - TODO: Implement periodic updates

4. **Authentication**
   - Currently allows guest uploads
   - TODO: Add Supabase Auth
   - TODO: Implement user dashboard

### Production Checklist

Before deploying to production:

- [ ] Replace mock OCR/LLM with real implementations
- [ ] Implement actual PDF generation
- [ ] Add comprehensive Medicare fee database
- [ ] Set up authentication
- [ ] Configure Stripe webhooks for production
- [ ] Set up email service (SendGrid, Resend, etc.)
- [ ] Add error tracking (Sentry, etc.)
- [ ] Implement rate limiting
- [ ] Add comprehensive logging
- [ ] Set up monitoring and analytics
- [ ] Security audit
- [ ] Legal review of disclaimers
- [ ] HIPAA compliance review (if applicable)
- [ ] Load testing

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key (server-side only) |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Yes | Stripe webhook signing secret |
| `NEXT_PUBLIC_BASE_URL` | Yes | Your application's base URL |

## Development

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Building for Production

```bash
npm run build
npm run start
```

## Deployment

This app can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Your own hosting (Docker, etc.)

### Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

Remember to update your Stripe webhook URL to your production domain.

## Legal & Disclaimers

**IMPORTANT:** This application does not provide legal, medical, or financial advice. It provides informational tools based on publicly available Medicare reference data.

- Not a law firm or medical billing advocate
- No attorney-client relationship is created
- Users are responsible for verifying all data
- Results are not guaranteed
- Users must customize all materials before use

See `/disclaimer` page for full disclaimers.

## Support

For issues or questions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

## License

[Your chosen license]

## Contributing

Contributions are welcome! Please read our contributing guidelines first.

---

Built with Next.js, TypeScript, Supabase, and Stripe.
