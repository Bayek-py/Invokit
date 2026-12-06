# InvoKit — invokit.net

Free invoice, estimate and receipt generators plus GST/VAT calculators and an ABN checker.
A fully static Next.js site: no server, no database, no accounts. Documents are built in the
browser and PDFs are generated client-side with `@react-pdf/renderer`.

## Stack

- Next.js 16 (App Router, `output: "export"`, Turbopack) · React 19 · TypeScript 5.9
- Tailwind CSS 3.4 · lucide-react icons · ESLint 9 (flat config)
- Node 20.9+ required (developed on Node 24)

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # static site in ./out
npm start          # serve ./out locally
```

## Project layout

```
src/app/                 pages (each sets its own canonical via pageMetadata)
src/components/
  GeneratorWorkspace.tsx editor + preview + download for one document type
  InvoiceEditor.tsx      form (labels adapt to invoice / estimate / receipt)
  DocumentPreview.tsx    on-screen preview
  DocumentPDF.tsx        PDF layout (mirrors the preview)
  SiteHeader/SiteFooter  navigation (header has the mobile menu)
src/context/InvoiceContext.tsx  state, local-draft autosave, ?region= presets
src/lib/documents.ts     per-document labels/colours, region presets, draft storage
src/lib/site.ts          SITE_URL, CONTACT_EMAIL, metadata + breadcrumb helpers
src/types/invoice.ts     data model, tax maths, date/currency formatting
public/_headers          security headers + noindex for *.pages.dev previews
```

### Region presets

Landing pages link to `/invoice-generator/?region=au|uk|us|ca|in|nz`, which pre-sets currency,
tax type/rate, tax-ID label and (for AU/NZ/IN) the "Tax Invoice" heading. The parameter is
removed from the URL after it's applied.

## Configuration

| Setting | Where | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_ABR_GUID` | build env var | Optional. Free GUID from the ABR (abr.business.gov.au → Tools → Web services). Enables live ABN results in-page. Without it the ABN tool validates the checksum and links to the official ABR record. |
| `CONTACT_EMAIL` | `src/lib/site.ts` | Shown on `/privacy/` when set. |
| `SITE_URL` | `src/lib/site.ts` | Canonical host (`https://www.invokit.net`). |

## Deploying to Cloudflare Pages

1. Create a Pages project → connect the repo (or `npx wrangler pages deploy out`).
   - Build command: `npm run build` · Output directory: `out` · Env var `NODE_VERSION=24`
   - Optional: `NEXT_PUBLIC_ABR_GUID=<your guid>`
2. Custom domains: add **www.invokit.net** (primary) and **invokit.net**.
3. Redirect apex → www: Cloudflare dashboard → Rules → Redirect Rules →
   `invokit.net/*` → `https://www.invokit.net/${1}` (301, preserve query string).
   (`_redirects` can't do domain-level redirects on Pages.)
4. Optional: enable Cloudflare Web Analytics (cookie-free) for the site.
5. After launch: submit `https://www.invokit.net/sitemap.xml` in Google Search Console.

## Known limitations

- PDFs use the built-in Helvetica font, which covers Latin characters (incl. € £ ¥).
  Non-Latin scripts typed into fields won't render in the PDF; ₹ prints as "INR".
- Drafts live in the browser's localStorage (per device, per browser).
