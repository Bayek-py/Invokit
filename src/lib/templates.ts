import type { InvoiceData } from "@/types/invoice";
import { blankItem } from "@/types/invoice";

/**
 * Industry presets loaded by ?template=<slug>. Kept small: this module ships to the browser.
 * Long-form page copy for each template lives in src/content/templates.ts.
 */
export interface TemplatePreset {
  name: string;
  items: { description: string; quantity: number; rate: number }[];
  paymentTerms: string;
  notes: string;
}

export const TEMPLATE_PRESETS: Record<string, TemplatePreset> = {
  "graphic-design": {
    name: "Graphic Design",
    items: [
      { description: "Logo design — 3 initial concepts, 2 revision rounds", quantity: 1, rate: 1200 },
      { description: "Brand style guide (colours, typography, usage rules)", quantity: 1, rate: 650 },
      { description: "Social media templates (set of 6)", quantity: 6, rate: 45 },
    ],
    paymentTerms: "Net 14",
    notes: "Final files (AI, SVG, PNG) and full usage rights are released once this invoice is paid.",
  },
  photography: {
    name: "Photography",
    items: [
      { description: "Event coverage — 4 hours on location", quantity: 4, rate: 175 },
      { description: "Photo editing & colour grading (edited images)", quantity: 120, rate: 4 },
      { description: "Online gallery + high-resolution downloads", quantity: 1, rate: 95 },
      { description: "Travel (km)", quantity: 60, rate: 0.85 },
    ],
    paymentTerms: "Due on Receipt",
    notes: "Includes a personal-use licence. Commercial licensing available on request.",
  },
  "web-development": {
    name: "Web Development",
    items: [
      { description: "Discovery & technical specification", quantity: 1, rate: 900 },
      { description: "Front-end development (hours)", quantity: 32, rate: 95 },
      { description: "CMS setup and content migration (hours)", quantity: 10, rate: 85 },
      { description: "Hosting & maintenance — first month", quantity: 1, rate: 120 },
    ],
    paymentTerms: "Net 14",
    notes: "Milestone 2 of 3. Source code is transferred on final payment.",
  },
  consulting: {
    name: "Consulting",
    items: [
      { description: "Strategy workshop (half day)", quantity: 1, rate: 1500 },
      { description: "Advisory hours — November", quantity: 12, rate: 220 },
      { description: "Market analysis report", quantity: 1, rate: 2400 },
    ],
    paymentTerms: "Net 30",
    notes: "Thank you for the engagement. Detailed timesheets are available on request.",
  },
  copywriting: {
    name: "Copywriting",
    items: [
      { description: "Website copy — home and 4 service pages", quantity: 5, rate: 280 },
      { description: "Blog articles (~1,200 words each)", quantity: 4, rate: 240 },
      { description: "Additional revision round", quantity: 1, rate: 90 },
    ],
    paymentTerms: "Net 14",
    notes: "Copyright in the final copy passes to the client on payment in full.",
  },
  marketing: {
    name: "Marketing Agency",
    items: [
      { description: "Monthly marketing retainer — December", quantity: 1, rate: 2500 },
      { description: "Paid social campaign management", quantity: 1, rate: 750 },
      { description: "Ad spend (passed through at cost)", quantity: 1, rate: 1800 },
    ],
    paymentTerms: "Net 14",
    notes: "Ad spend is billed at cost; receipts from the ad platforms are attached.",
  },
  cleaning: {
    name: "Cleaning Services",
    items: [
      { description: "Regular office clean (weekly visits)", quantity: 4, rate: 160 },
      { description: "Carpet steam clean (rooms)", quantity: 3, rate: 65 },
      { description: "Window cleaning — interior and exterior", quantity: 1, rate: 140 },
    ],
    paymentTerms: "Net 7",
    notes: "Service period: 1–30 November. Thank you for your continued business.",
  },
  plumbing: {
    name: "Plumbing",
    items: [
      { description: "Call-out fee", quantity: 1, rate: 90 },
      { description: "Labour — leak repair and pipe replacement (hours)", quantity: 2.5, rate: 110 },
      { description: "Materials — copper pipe, fittings, valves", quantity: 1, rate: 145 },
      { description: "Hot water system service", quantity: 1, rate: 180 },
    ],
    paymentTerms: "Due on Receipt",
    notes: "Workmanship guaranteed for 12 months. Licence no. available on request.",
  },
  electrician: {
    name: "Electrician",
    items: [
      { description: "Labour — install downlights and switches (hours)", quantity: 4, rate: 105 },
      { description: "LED downlights", quantity: 8, rate: 38 },
      { description: "Safety switch (RCD) supply and install", quantity: 1, rate: 240 },
      { description: "Electrical safety certificate", quantity: 1, rate: 85 },
    ],
    paymentTerms: "Net 7",
    notes: "All work completed to current wiring standards. Certificate of compliance attached.",
  },
  landscaping: {
    name: "Landscaping",
    items: [
      { description: "Garden design and site preparation", quantity: 1, rate: 650 },
      { description: "Turf supply and laying (m²)", quantity: 85, rate: 14 },
      { description: "Plants and mulch", quantity: 1, rate: 720 },
      { description: "Green waste removal", quantity: 1, rate: 180 },
    ],
    paymentTerms: "Net 14",
    notes: "Please water new turf daily for the first two weeks.",
  },
  handyman: {
    name: "Handyman",
    items: [
      { description: "Labour — general repairs (hours)", quantity: 5, rate: 75 },
      { description: "Door rehang and hardware replacement", quantity: 2, rate: 60 },
      { description: "Materials and consumables", quantity: 1, rate: 84 },
    ],
    paymentTerms: "Due on Receipt",
    notes: "Thanks for your business — happy to help with any future jobs.",
  },
  tutoring: {
    name: "Tutoring",
    items: [
      { description: "Maths tutoring — 1-hour sessions (November)", quantity: 8, rate: 60 },
      { description: "Exam preparation pack", quantity: 1, rate: 45 },
    ],
    paymentTerms: "Net 7",
    notes: "Sessions cancelled with less than 24 hours' notice are charged in full.",
  },
  catering: {
    name: "Catering",
    items: [
      { description: "Corporate lunch buffet (per guest)", quantity: 45, rate: 28 },
      { description: "Beverage package (per guest)", quantity: 45, rate: 9 },
      { description: "Wait staff (hours)", quantity: 8, rate: 42 },
      { description: "Equipment hire and delivery", quantity: 1, rate: 220 },
    ],
    paymentTerms: "Net 14",
    notes: "Final guest numbers confirmed on the event date. Deposit already received has been deducted.",
  },
  "personal-training": {
    name: "Personal Training",
    items: [
      { description: "Personal training sessions (60 min)", quantity: 10, rate: 70 },
      { description: "Custom nutrition plan", quantity: 1, rate: 120 },
      { description: "Fitness assessment", quantity: 1, rate: 50 },
    ],
    paymentTerms: "Due on Receipt",
    notes: "10-session pack valid for 3 months from the invoice date.",
  },
};

export function getTemplatePreset(slug: string | null | undefined): TemplatePreset | null {
  if (!slug) return null;
  return Object.prototype.hasOwnProperty.call(TEMPLATE_PRESETS, slug) ? TEMPLATE_PRESETS[slug] : null;
}

/** Apply an industry preset: replaces line items, keeps the user's business/client details. */
export function applyTemplatePreset(data: InvoiceData, slug: string): InvoiceData {
  const preset = getTemplatePreset(slug);
  if (!preset) return data;
  return {
    ...data,
    items: preset.items.map((i) => ({ ...blankItem(), ...i })),
    paymentTerms: preset.paymentTerms,
    notes: preset.notes,
  };
}
