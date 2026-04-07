# 15 — Global Invoice + Estimate + Receipt Hub

## Project Identity
- **Name:** InvoiceZap / BillForge / InvoKit (short, action-verb, .com available)
- **Tagline:** "Send invoices. Get paid. That's it."
- **Stack:** Next.js 14 (App Router) + Vercel + Supabase (auth + DB) + Stripe Connect
- **Domain strategy:** Keyword-adjacent .com (avoid exact-match "invoice-generator.com" — taken). Target brandable + memorable.

---

## Revenue Model (Priority Order)

| Stream | When | How |
|--------|------|-----|
| Freemium (watermark) | Day 1 | Free invoices have small "Made with [Brand]" footer. Pay to remove. |
| Pro subscription | Day 1 | $10/mo or $79/yr — remove watermark, recurring invoices, client portal |
| Payment processing fee | Month 2 | Stripe Connect: user collects payment via invoice link, you take 1-1.5% on top of Stripe's fee |
| Business tier | Month 3 | $25/mo — team seats, multi-brand, expense tracking, reports |
| Affiliate | Month 2 | Bookkeeping tools (QuickBooks, Xero, FreshBooks), payment processors |
| Template marketplace | Month 4 | Sell premium invoice designs ($5-15 one-time) |

**Target:** $6K MRR by month 6, $25K MRR by month 12.

**Revenue multiplier:** The payment processing fee is the real play. If 1,000 users process $5K/mo average through your invoices, that's $50K-75K/mo in processing fees alone at 1-1.5%.

---

## Core Features (ordered by SEO + revenue impact)

| Feature | Target Keyword | Volume | Priority |
|---------|---------------|--------|----------|
| Invoice generator | "invoice generator" | 49,500 (CPC $7.16) | P0 |
| Free invoice template | "free invoice template" | 110,000 | P0 |
| Estimate/quote creator | "estimate template" | 33,100 | P0 |
| Receipt generator | "receipt maker" | 27,100 | P1 |
| Credit note template | "credit note template" | 14,800 | P1 |
| Purchase order | "purchase order template" | 40,500 | P1 |
| Recurring invoices | "recurring invoice" | 6,600 | P2 (Pro) |
| AU GST invoice | "gst invoice template" | 9,900 (AU) | P1 |
| ABN validator | "abn lookup" | 1,000,000 (AU) | P1 |
| Payment links | — | — | P2 (Pro) |

---

## SEO Architecture (Max Traffic Strategy)

### URL Structure
```
/                                    → Homepage (hero: create invoice in 60 seconds)
/invoice-generator                   → Main tool page (primary landing)
/invoice-templates                   → Template gallery hub
/invoice-templates/[style]           → e.g., /invoice-templates/professional
/invoice-templates/[industry]        → e.g., /invoice-templates/construction
/estimate-generator                  → Estimate/quote tool
/receipt-generator                   → Receipt tool
/credit-note-generator               → Credit note tool
/purchase-order-generator            → PO tool
/tools/gst-calculator                → AU GST calculator (traffic magnet)
/tools/abn-lookup                    → ABN validator (traffic magnet)
/tools/tax-invoice-checker           → "Is my invoice GST-compliant?" checker
/blog/                               → Blog index
/blog/how-to-create-an-invoice       → Pillar content
/invoice-examples/[industry]         → e.g., /invoice-examples/freelance-design
/guides/invoicing-for-[country]      → e.g., /guides/invoicing-for-australia
```

### Programmatic SEO Pages (The Traffic Machine)

1. **Invoice Templates by Industry** (50+ pages):
   - `/invoice-templates/[industry]` — e.g., /invoice-templates/photography
   - Each: visual preview, download CTA, industry-specific tips, required fields
   - Target: "[industry] invoice template" (each 1K-20K/mo)

2. **Invoice Templates by Style** (15+ pages):
   - `/invoice-templates/[style]` — e.g., /invoice-templates/minimalist
   - Target: "[style] invoice template"

3. **Invoice Examples by Role/Industry** (50+ pages):
   - `/invoice-examples/[slug]` — e.g., /invoice-examples/freelance-writer
   - Full filled-out example with annotations explaining each field
   - Target: "[role] invoice example"

4. **Country Invoicing Guides** (20+ pages):
   - `/guides/invoicing-for-[country]` — e.g., /guides/invoicing-for-australia
   - Tax rules, required fields, currency, compliance
   - Target: "how to invoice in [country]," "[country] invoice requirements"

5. **Calculator/Tool Pages** (5+ pages):
   - `/tools/gst-calculator` — massive AU traffic
   - `/tools/abn-lookup` — 1M/mo AU searches
   - `/tools/sales-tax-calculator` — US traffic
   - `/tools/vat-calculator` — EU traffic

### Every Template/Tool Page Must Have:
1. **H1** = exact keyword ("Free Professional Invoice Template")
2. **Visual preview** of the template (full invoice image, WebP)
3. **"Use This Template" CTA** — opens generator pre-loaded
4. **Instructional content** (400-600 words):
   - What to include on this type of invoice
   - Legal requirements for this industry/country
   - Common mistakes
5. **FAQ schema** (JSON-LD)
6. **HowTo schema** where applicable
7. **Internal links** to related templates, calculator tools, blog posts
8. **Breadcrumbs** with schema
9. **Meta title:** `Free [Industry] Invoice Template — Download PDF | BrandName`

### Site-Wide Technical SEO
- **SSG all template/example/guide pages** — static, cacheable
- **Dynamic generator app** is client-side with server actions for PDF generation
- **Core Web Vitals:** LCP < 1.5s, optimize template preview images aggressively
- **Sitemap** with sections: templates, examples, guides, tools, blog
- **Schema:** WebApplication, HowTo, FAQ, BreadcrumbList, Article, Product (for paid templates)
- **Multi-region:** EN-US (default), EN-AU (GST features), EN-GB (VAT features) via subdirectories
- **Meta title format:** `[Descriptor] Invoice [Template/Generator] — Free PDF | BrandName`

### Content Strategy

**Phase 1 — Seed (launch):**
- Main invoice generator page (the tool itself)
- 10 industry template pages (freelance, construction, photography, consulting, design, retail, IT, legal, medical, cleaning)
- 3 style pages (professional, modern, simple)
- 3 blog pillars:
  - "How to Create an Invoice (Complete Guide 2026)"
  - "What to Include on an Invoice — Legal Requirements by Country"
  - "Invoice vs Receipt vs Estimate — What's the Difference?"

**Phase 2 — Scale (month 2-3):**
- 30 more industry templates
- 10 country guides (AU, US, UK, CA, NZ, DE, FR, NL, SG, IN)
- 20 invoice example pages
- Calculator tools (GST, VAT, sales tax)
- ABN lookup tool (AU traffic magnet)
- Blog: "Best Invoice Software for [Industry]" x 10

**Phase 3 — Dominate (month 4+):**
- 50+ industry pages
- Estimate, receipt, credit note, PO generators (each with own template ecosystem)
- "[Software] vs [Brand]" comparison pages (FreshBooks vs, Wave vs, etc.)
- Integration guides ("How to send invoices from Google Sheets")

### Link Building Strategy
1. **Free tools as link magnets** — GST calculator, ABN lookup, tax invoice checker
2. **Small business blog outreach** — "freelancer invoicing checklist" infographic
3. **Accounting/bookkeeping communities** — r/freelance, r/smallbusiness, accounting forums
4. **Product Hunt launch** — "The fastest invoice generator"
5. **Partnership content** with payment processors (Stripe, PayPal)
6. **Template as lead magnet** — "Download our free invoice template pack" (PDF + Excel + Google Sheets)

---

## Technical Implementation Plan

### Phase 1: MVP (Weeks 1-3)
- [ ] Domain + Vercel + Supabase setup
- [ ] Next.js 14 App Router scaffold
- [ ] Invoice editor:
  - Business details (name, ABN/tax ID, address, logo)
  - Client details (name, email, address)
  - Line items (description, qty, rate, tax, total)
  - Tax toggle (GST/VAT/sales tax/none) with auto-calculation
  - Notes, payment terms, due date
  - Invoice numbering (auto-increment)
- [ ] PDF generation (server-side via `@react-pdf/renderer` or Puppeteer)
- [ ] 6 invoice designs (Professional, Modern, Simple, Bold, Classic, Minimal)
- [ ] Freemium: watermark on free, Stripe checkout for Pro
- [ ] AU GST calculator tool page
- [ ] 10 industry template pages (SSG)
- [ ] JSON-LD schemas
- [ ] Sitemap + GSC

### Phase 2: Expand + Monetize (Weeks 4-6)
- [ ] User accounts (Supabase Auth) — saved invoices, client list
- [ ] Recurring invoices (Pro)
- [ ] Estimate/quote generator
- [ ] ABN lookup integration (ABR web services API)
- [ ] Email delivery (send invoice via email directly)
- [ ] Payment links (Stripe Connect — user connects their Stripe)
- [ ] 20 more template pages
- [ ] Blog with 5 articles
- [ ] Affiliate setup (QuickBooks, Xero partner programs)

### Phase 3: Scale (Weeks 7-12)
- [ ] Receipt generator
- [ ] Credit note generator
- [ ] Purchase order generator
- [ ] Country guides (10 countries)
- [ ] "Paid/Unpaid/Overdue" dashboard
- [ ] Automated payment reminders (Pro)
- [ ] Xero/QuickBooks CSV export
- [ ] 30+ more programmatic pages

### Phase 4: Growth (Month 4+)
- [ ] Multi-currency support (auto-detect by country)
- [ ] Client portal ("View and pay your invoice online")
- [ ] Expense tracking (snap receipt → attach to invoice)
- [ ] Team/business tier ($25/mo)
- [ ] Zapier/Make integration
- [ ] Mobile app (React Native)
- [ ] White-label for agencies

---

## AU-Specific Differentiator (Wedge Strategy)
The global invoice market is crowded, but AU-specific features create a defensible niche:
- **ABN validation** on every invoice (via ABR API — free)
- **GST-inclusive/exclusive toggle** with correct calculation
- **Tax invoice compliance checker** — "Does this invoice meet ATO requirements?"
- **BAS-ready export** — quarterly GST summary for BAS lodgement
- **Award this in search:** target "tax invoice template australia," "gst invoice," "abn invoice" — lower competition, high intent

Then expand globally using the same engine with country-specific tax modules.

---

## Competitors to Study
| Site | What to learn |
|------|--------------|
| Invoice-Generator.com | Simplicity, SEO, no-signup flow |
| Wave | Free model → upsell payments/payroll |
| Zoho Invoice | Feature depth, pricing tiers |
| FreshBooks | Premium positioning, conversion funnel |
| Canva Invoice | Design templates, brand trust |

---

## KPIs to Track
- Organic sessions/week (target: 8K by month 3, 40K by month 6)
- Invoices created/day
- Free → Pro conversion rate (target: 3-6%)
- Payment volume processed through platform
- Revenue per user per month (ARPU)
- Template/guide pages indexed
- ABN lookup / GST calculator usage (top-of-funnel metrics)
