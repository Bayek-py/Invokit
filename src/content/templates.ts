/** Long-form copy for /invoice-templates/<slug>/ pages (server-only). Line items live in lib/templates.ts. */

export interface TemplateContent {
  slug: string;
  name: string;
  /** <title> without the " | InvoKit" suffix. */
  title: string;
  description: string;
  h1: string;
  intro: string;
  audience: string;
  include: string[];
  tips: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  sample: { business: string; businessAddress: string; client: string; clientAddress: string; currency: string };
}

export const TEMPLATE_CONTENT: TemplateContent[] = [
  {
    slug: "graphic-design",
    name: "Graphic Design",
    title: "Graphic Design Invoice Template (Free PDF)",
    description:
      "Free graphic design invoice template with logo, branding and revision line items. Fill it in online, add your logo and download a professional PDF.",
    h1: "Graphic Design Invoice Template",
    intro:
      "Bill clients for logos, brand identities and design retainers with an invoice that looks as polished as your work. The template is pre-filled with typical design line items — edit them, add your logo and download a PDF.",
    audience: "graphic designers",
    include: [
      "A clear description of each deliverable (e.g. “logo suite — 3 concepts, 2 revisions”) so scope is obvious",
      "Revision rounds included, and the rate for extra rounds",
      "Usage rights or licence terms — and when they transfer (usually on payment)",
      "Project or purchase-order reference if the client uses one",
      "Your payment details and due date",
    ],
    tips: [
      "Ask for a 30–50% deposit on new projects and invoice the balance on delivery of final files.",
      "Release editable source files only after the invoice is paid — say so in the notes.",
      "Bill extra revision rounds as their own line item so the client sees exactly what changed the price.",
    ],
    faqs: [
      {
        q: "Should I charge hourly or per project for design work?",
        a: "Per-project pricing suits well-defined work such as logos and brand kits; hourly billing suits open-ended changes and retainers. Many designers quote a project fee and bill extra revisions hourly — the template supports both on one invoice.",
      },
      {
        q: "When should design files be handed over?",
        a: "A common approach is to share watermarked or low-resolution proofs during the project and deliver final, editable files once the invoice is paid. State this in your notes so it's agreed up front.",
      },
    ],
    related: ["web-development", "copywriting", "marketing"],
    sample: {
      business: "Studio Kite Design",
      businessAddress: "41 King Street\nBrisbane QLD 4000",
      client: "Fernhill Coffee Roasters",
      clientAddress: "9 Market Lane\nBrisbane QLD 4006",
      currency: "AUD",
    },
  },
  {
    slug: "photography",
    name: "Photography",
    title: "Photography Invoice Template (Free PDF)",
    description:
      "Free photography invoice template for shoots, editing, galleries and travel. Add your logo and licence terms, then download a professional PDF invoice.",
    h1: "Photography Invoice Template",
    intro:
      "Invoice for weddings, events, portraits and commercial shoots without wrestling a spreadsheet. The template includes session time, editing, gallery delivery and travel — the line items photographers bill most.",
    audience: "photographers",
    include: [
      "Shoot date, location and hours on site",
      "Editing as a separate line (per image or per hour)",
      "Deliverables: number of edited images, gallery link, prints or albums",
      "Licence terms — personal or commercial use, and any exclusivity",
      "Travel or accommodation costs, itemised",
    ],
    tips: [
      "Take a booking deposit to secure the date and deduct it on the final invoice.",
      "Separate the licence fee from your creative fee for commercial clients — it makes usage rights explicit.",
      "Set a delivery-on-payment rule for high-resolution files.",
    ],
    faqs: [
      {
        q: "How do I invoice a photography deposit?",
        a: "Send a deposit invoice when the client books, then a final invoice after the shoot that lists the full fee and subtracts the deposit already paid. Mention the deposit amount in the notes so the balance is clear.",
      },
      {
        q: "Should travel be included in my photography rate?",
        a: "For local work many photographers include it; for longer distances, list travel separately (for example per kilometre or mile) so clients can see why the total changed.",
      },
    ],
    related: ["graphic-design", "marketing", "catering"],
    sample: {
      business: "Lumen Photography",
      businessAddress: "Unit 3, 18 Bay Road\nAuckland 1010",
      client: "Harbourside Events Ltd",
      clientAddress: "200 Quay Street\nAuckland 1010",
      currency: "NZD",
    },
  },
  {
    slug: "web-development",
    name: "Web Development",
    title: "Web Development Invoice Template (Free PDF)",
    description:
      "Free web development invoice template for milestones, development hours, hosting and maintenance. Fill it in online and download a professional PDF.",
    h1: "Web Development Invoice Template",
    intro:
      "Bill for websites and apps by milestone or by the hour. This template is set up with discovery, development, CMS work and hosting — edit the lines to match your statement of work.",
    audience: "web developers and agencies",
    include: [
      "Milestone name and number (e.g. “Milestone 2 of 3 — build”)",
      "Hours by phase, with your hourly rate",
      "Recurring items such as hosting, domains or maintenance — and the period covered",
      "Third-party costs (themes, plugins, licences) shown separately",
      "When code, accounts and IP are handed over",
    ],
    tips: [
      "Tie invoices to milestones in your proposal so each one is easy for the client to approve.",
      "Invoice maintenance retainers in advance on the same date each month.",
      "Keep a timesheet export ready for hourly invoices — clients often ask for it.",
    ],
    faqs: [
      {
        q: "How should I structure invoices for a website project?",
        a: "A common split is a deposit at kickoff, a payment after design approval, and the balance at launch. Each invoice references the milestone and the proposal or contract it belongs to.",
      },
      {
        q: "Should hosting be on the same invoice as development?",
        a: "You can combine them, but recurring hosting or maintenance is clearer on its own monthly invoice so the client's accounts team can set it up as a repeating cost.",
      },
    ],
    related: ["graphic-design", "consulting", "marketing"],
    sample: {
      business: "Brightline Web Co.",
      businessAddress: "12 Albert Street\nManchester M2 5PE",
      client: "Oakfield Dental Group",
      clientAddress: "3 Deansgate\nManchester M3 4LQ",
      currency: "GBP",
    },
  },
  {
    slug: "consulting",
    name: "Consulting",
    title: "Consulting Invoice Template (Free PDF)",
    description:
      "Free consulting invoice template for advisory hours, workshops and fixed-fee projects. Professional layout, your logo, instant PDF download.",
    h1: "Consulting Invoice Template",
    intro:
      "Whether you bill by the hour, by the day or per engagement, a clean consulting invoice helps it sail through a client's approval process. The template includes a workshop, advisory hours and a report deliverable.",
    audience: "consultants and advisers",
    include: [
      "The engagement or contract reference and the period covered",
      "Hours or days worked, with your rate",
      "Fixed-fee deliverables listed by name",
      "Reimbursable expenses, itemised and at cost",
      "A purchase-order number if the client requires one — invoices without it are often rejected",
    ],
    tips: [
      "Large clients frequently pay on Net 30 or longer; agree payment terms in your engagement letter.",
      "Send invoices to the accounts payable address, not just your contact, and copy your contact in.",
      "Offer a timesheet summary for hourly work to avoid back-and-forth queries.",
    ],
    faqs: [
      {
        q: "What payment terms do consultants usually use?",
        a: "Net 14 or Net 30 is typical. Enterprise clients sometimes insist on Net 45 or 60 — factor that into cash flow and agree it in writing before work starts.",
      },
      {
        q: "How do I bill expenses as a consultant?",
        a: "List each reimbursable expense on its own line at cost (or with any agreed handling fee) and keep receipts in case the client asks for them.",
      },
    ],
    related: ["web-development", "marketing", "copywriting"],
    sample: {
      business: "Meridian Advisory",
      businessAddress: "500 Bourke Street\nMelbourne VIC 3000",
      client: "Coastline Logistics Pty Ltd",
      clientAddress: "77 Pier Street\nPort Melbourne VIC 3207",
      currency: "AUD",
    },
  },
  {
    slug: "copywriting",
    name: "Copywriting",
    title: "Copywriting Invoice Template (Free PDF)",
    description:
      "Free copywriting and freelance writing invoice template — bill per word, per article or per project. Add your details and download a PDF.",
    h1: "Copywriting Invoice Template",
    intro:
      "Bill for web pages, articles, email sequences and editing in minutes. The template lists page copy, articles and a revision round — change the quantities and rates to match your quote.",
    audience: "copywriters and freelance writers",
    include: [
      "Each piece of content by title or type, with word count where relevant",
      "Your rate per word, per piece or per hour",
      "Revision rounds included and any extra charged",
      "When copyright or usage rights pass to the client",
      "Kill fee terms if a project is cancelled",
    ],
    tips: [
      "Invoice on delivery of the first draft for one-off pieces, or monthly for ongoing content.",
      "Quote a per-piece price rather than per word for SEO articles — clients find it easier to budget.",
      "Spell out a kill fee (often 25–50%) in your terms for work cancelled midway.",
    ],
    faqs: [
      {
        q: "Should I charge per word or per project?",
        a: "Per-word pricing is transparent for editorial work; per-project pricing rewards efficiency and is easier for clients to approve. You can mix both on one invoice.",
      },
      {
        q: "When does copyright transfer for commissioned copy?",
        a: "That depends on your contract. Many writers state that rights transfer once the invoice is paid in full, which also encourages prompt payment.",
      },
    ],
    related: ["marketing", "graphic-design", "consulting"],
    sample: {
      business: "Inkwell Copy",
      businessAddress: "8 Wellington St W\nToronto ON M5J 2N7",
      client: "Northpeak Outdoor Gear",
      clientAddress: "1500 Queen St W\nToronto ON M6K 1L9",
      currency: "CAD",
    },
  },
  {
    slug: "marketing",
    name: "Marketing Agency",
    title: "Marketing Invoice Template (Free PDF)",
    description:
      "Free marketing agency invoice template for retainers, campaign management and pass-through ad spend. Professional PDF in seconds.",
    h1: "Marketing Agency Invoice Template",
    intro:
      "Agencies bill a mix of retainers, project fees and media costs. This template separates your management fee from ad spend so clients can see exactly where their budget went.",
    audience: "marketing agencies and freelancers",
    include: [
      "The retainer period (e.g. “December 2026”)",
      "Campaign or project names",
      "Ad spend or media costs on separate lines, marked as pass-through",
      "Any performance bonuses agreed in the contract",
      "Your payment terms and late-payment policy",
    ],
    tips: [
      "Bill retainers in advance at the start of each month.",
      "Ask clients with large media budgets to pay ad platforms directly, or invoice spend before you incur it.",
      "Attach platform receipts for pass-through costs to avoid disputes.",
    ],
    faqs: [
      {
        q: "Should ad spend be on the agency invoice?",
        a: "It can be, as a separate pass-through line at cost. Some agencies prefer the client's card to be on the ad account so the spend never touches the agency's books.",
      },
      {
        q: "When should a retainer be invoiced?",
        a: "Most agencies invoice retainers in advance — on the first of the month for that month's work — so cash flow isn't tied to delivery dates.",
      },
    ],
    related: ["copywriting", "graphic-design", "web-development"],
    sample: {
      business: "Signal & Co. Marketing",
      businessAddress: "220 W 42nd St\nNew York, NY 10036",
      client: "Greenleaf Home Goods",
      clientAddress: "48 Spring St\nBrooklyn, NY 11211",
      currency: "USD",
    },
  },
  {
    slug: "cleaning",
    name: "Cleaning Services",
    title: "Cleaning Invoice Template (Free PDF)",
    description:
      "Free cleaning services invoice template for regular and one-off cleans — office, home, carpets and windows. Download a professional PDF.",
    h1: "Cleaning Services Invoice Template",
    intro:
      "Invoice regular commercial contracts or one-off deep cleans with clear, itemised lines. The template is set up for weekly visits plus extras like carpets and windows.",
    audience: "cleaning businesses",
    include: [
      "The service address if it differs from the billing address",
      "The service period or visit dates",
      "Each service type with quantity (visits, rooms, hours)",
      "Supplies or equipment charges if billed separately",
      "Your cancellation or lock-out policy",
    ],
    tips: [
      "Invoice recurring contracts on a fixed schedule — weekly, fortnightly or monthly.",
      "List extras (oven, carpets, windows) separately so clients can see the base price stays the same.",
      "Offer direct debit or bank transfer details on every invoice to speed up payment.",
    ],
    faqs: [
      {
        q: "How often should I invoice regular cleaning clients?",
        a: "Match your invoices to the contract: weekly for residential clients, monthly for commercial contracts. Consistency makes payment routine for the client.",
      },
      {
        q: "Should I charge for cleaning supplies?",
        a: "Most cleaners include standard supplies in their rate and charge separately for specialist products or equipment hire. Either way, state it on the invoice.",
      },
    ],
    related: ["handyman", "landscaping", "plumbing"],
    sample: {
      business: "Sparkle Commercial Cleaning",
      businessAddress: "15 Station Road\nLeeds LS1 4DY",
      client: "Wharf Street Offices",
      clientAddress: "2 Wharf Street\nLeeds LS2 7EQ",
      currency: "GBP",
    },
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    title: "Plumbing Invoice Template (Free PDF)",
    description:
      "Free plumbing invoice template with call-out fee, labour hours and materials. Add your licence details and download a professional PDF on site.",
    h1: "Plumbing Invoice Template",
    intro:
      "Send a professional invoice before you leave the job. This plumbing template splits the call-out fee, labour and materials — the three lines customers most want to see.",
    audience: "plumbers",
    include: [
      "Job address and date of the work",
      "Call-out or attendance fee",
      "Labour hours and your hourly rate",
      "Materials and parts, itemised or as a total",
      "Licence number and any warranty on workmanship",
    ],
    tips: [
      "Invoice on completion — ideally from your phone before you leave site.",
      "Show labour and materials separately; it heads off “why so expensive?” questions.",
      "Add your licence number to the notes or tax-ID field where your local rules require it.",
    ],
    faqs: [
      {
        q: "Should plumbers itemise materials on invoices?",
        a: "Itemising major parts builds trust; small consumables can be grouped into one line. Keep your supplier receipts in case a customer queries a price.",
      },
      {
        q: "Can I send an invoice from my phone on site?",
        a: "Yes. InvoKit works in your phone's browser — fill in the job, download the PDF and email or message it to the customer straight away.",
      },
    ],
    related: ["electrician", "handyman", "landscaping"],
    sample: {
      business: "Rapid Flow Plumbing",
      businessAddress: "6 Trade Court\nPerth WA 6000",
      client: "Sarah Nguyen",
      clientAddress: "27 Ocean Drive\nCottesloe WA 6011",
      currency: "AUD",
    },
  },
  {
    slug: "electrician",
    name: "Electrician",
    title: "Electrician Invoice Template (Free PDF)",
    description:
      "Free electrician invoice template for labour, fittings and compliance certificates. Professional layout, your logo and licence, instant PDF.",
    h1: "Electrician Invoice Template",
    intro:
      "Bill for installs, repairs and inspections with a clean, trade-ready invoice. The template covers labour, fittings, a safety switch and a compliance certificate.",
    audience: "electricians",
    include: [
      "Job address and completion date",
      "Labour hours and rate",
      "Fittings and parts with quantities",
      "Certificates or test reports issued",
      "Your licence or registration number",
    ],
    tips: [
      "Attach or reference any compliance certificate you issue — clients often need it for insurance or sale.",
      "Quote large jobs first with an estimate, then convert it to the invoice so nothing is missed.",
      "Use Due on Receipt or Net 7 terms for residential customers.",
    ],
    faqs: [
      {
        q: "What should an electrician's invoice include?",
        a: "Your business and licence details, the job address, labour, parts, any certificates issued, tax if you're registered, and the total due with payment details.",
      },
      {
        q: "Should I send an estimate before the job?",
        a: "For anything beyond a small call-out, yes. Use the estimate generator, get the customer's approval, then convert the estimate into an invoice when the work is done.",
      },
    ],
    related: ["plumbing", "handyman", "landscaping"],
    sample: {
      business: "Voltline Electrical",
      businessAddress: "22 Industrial Ave\nAdelaide SA 5000",
      client: "Mark & Priya Collins",
      clientAddress: "5 Hillside Road\nNorwood SA 5067",
      currency: "AUD",
    },
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    title: "Landscaping Invoice Template (Free PDF)",
    description:
      "Free landscaping and lawn care invoice template — design, turf, plants and waste removal. Fill in online and download a professional PDF.",
    h1: "Landscaping Invoice Template",
    intro:
      "From one-off garden makeovers to regular lawn maintenance, this template keeps materials, labour and disposal costs clear. It's pre-filled with a typical garden installation.",
    audience: "landscapers and gardeners",
    include: [
      "Site address and dates worked",
      "Design or consultation fees",
      "Materials by quantity (m² of turf, cubic metres of soil, plants)",
      "Labour, plant hire and green-waste removal",
      "Aftercare instructions in the notes",
    ],
    tips: [
      "Take a deposit to cover materials on bigger jobs.",
      "Invoice regular maintenance monthly with the visit dates listed.",
      "Use the notes for aftercare (watering, mowing) — it shows professionalism and reduces call-backs.",
    ],
    faqs: [
      {
        q: "How do landscapers charge for materials?",
        a: "Usually by quantity — square metres of turf, cubic metres of soil or mulch — at a price that includes any markup. List each material so the customer can follow the total.",
      },
      {
        q: "Should lawn mowing be invoiced per visit or monthly?",
        a: "Monthly invoicing with the visit dates listed is easier for both sides. One-off jobs are best invoiced on completion.",
      },
    ],
    related: ["handyman", "cleaning", "plumbing"],
    sample: {
      business: "Evergreen Landscapes",
      businessAddress: "88 Nursery Road\nGeelong VIC 3220",
      client: "Lakeside Body Corporate",
      clientAddress: "1 Lakeside Way\nGeelong VIC 3220",
      currency: "AUD",
    },
  },
  {
    slug: "handyman",
    name: "Handyman",
    title: "Handyman Invoice Template (Free PDF)",
    description:
      "Free handyman invoice template for repairs, odd jobs and materials. Simple, professional layout — fill it in on your phone and send a PDF.",
    h1: "Handyman Invoice Template",
    intro:
      "A quick, professional invoice for repairs and odd jobs. The template lists labour, a couple of fixed-price tasks and materials — just edit the lines and download.",
    audience: "handymen and maintenance pros",
    include: [
      "Each task completed, in plain language",
      "Hours worked or a fixed price per task",
      "Materials purchased for the job",
      "Job address and date",
      "How the customer can pay",
    ],
    tips: [
      "Set a minimum call-out charge (for example one hour) and show it on the invoice.",
      "Photograph receipts for materials so you can answer questions quickly.",
      "Ask for payment on completion for small jobs.",
    ],
    faqs: [
      {
        q: "Should I charge hourly or per job?",
        a: "Hourly suits unpredictable repairs; fixed prices suit common tasks like hanging doors or assembling furniture. Mixing both on one invoice is normal.",
      },
      {
        q: "Do I need to charge tax as a handyman?",
        a: "That depends on whether you're registered for GST, VAT or sales tax where you work. If you are, choose the tax type in the generator and it's calculated automatically.",
      },
    ],
    related: ["plumbing", "electrician", "landscaping"],
    sample: {
      business: "FixRight Handyman Services",
      businessAddress: "14 Elm Street\nAustin, TX 78701",
      client: "Daniel Ortiz",
      clientAddress: "302 Cedar Lane\nAustin, TX 78704",
      currency: "USD",
    },
  },
  {
    slug: "tutoring",
    name: "Tutoring",
    title: "Tutoring Invoice Template (Free PDF)",
    description:
      "Free tutoring invoice template for lessons, session packs and materials. Professional PDF for parents and students in seconds — no signup.",
    h1: "Tutoring Invoice Template",
    intro:
      "Bill parents or students for lessons in a format that looks organised and trustworthy. The template lists a month of sessions plus study materials.",
    audience: "tutors and teachers",
    include: [
      "Student name and subject",
      "Session dates or the number of sessions in the period",
      "Your rate per session or per hour",
      "Materials, exam fees or resources",
      "Your cancellation policy",
    ],
    tips: [
      "Invoice monthly in advance, or sell session packs paid up front.",
      "Put your late-cancellation policy on every invoice.",
      "List session dates so parents can match the invoice to their calendar.",
    ],
    faqs: [
      {
        q: "Should tutoring be paid in advance?",
        a: "Many tutors invoice at the start of each month or sell packs of sessions paid up front. It reduces chasing and missed payments.",
      },
      {
        q: "How do I handle missed sessions on an invoice?",
        a: "Follow your cancellation policy: charge late cancellations as normal sessions, and credit sessions you cancelled yourself on the next invoice.",
      },
    ],
    related: ["personal-training", "consulting", "copywriting"],
    sample: {
      business: "Bright Minds Tutoring",
      businessAddress: "70 College Road\nBirmingham B15 2TT",
      client: "The Patel Family",
      clientAddress: "11 Church Lane\nBirmingham B17 9QP",
      currency: "GBP",
    },
  },
  {
    slug: "catering",
    name: "Catering",
    title: "Catering Invoice Template (Free PDF)",
    description:
      "Free catering invoice template for events — per-guest menus, beverages, staff and equipment hire. Download a professional PDF invoice.",
    h1: "Catering Invoice Template",
    intro:
      "Invoice events with per-guest pricing, staff hours and equipment hire laid out clearly. The template is set up for a 45-guest corporate lunch.",
    audience: "caterers and event suppliers",
    include: [
      "Event name, date and venue",
      "Menu or package per guest, with final guest numbers",
      "Beverages, staff hours and equipment hire",
      "Deposit already paid and the balance due",
      "Dietary or service notes if relevant",
    ],
    tips: [
      "Take a deposit at booking and confirm final numbers a few days before the event.",
      "Invoice the balance on the event day or immediately after.",
      "Show staff hours separately so overtime is easy to explain.",
    ],
    faqs: [
      {
        q: "How do I show a deposit on a catering invoice?",
        a: "List the full event cost, then note the deposit already received in the notes and request the balance. Some caterers add a negative line for the deposit so the total equals the amount due.",
      },
      {
        q: "Should catering be priced per head?",
        a: "Per-head pricing is standard for menus and beverage packages; staff, delivery and equipment are usually separate lines.",
      },
    ],
    related: ["photography", "cleaning", "marketing"],
    sample: {
      business: "Olive & Thyme Catering",
      businessAddress: "4 Harbour Street\nSydney NSW 2000",
      client: "Quayline Finance",
      clientAddress: "1 Bligh Street\nSydney NSW 2000",
      currency: "AUD",
    },
  },
  {
    slug: "personal-training",
    name: "Personal Training",
    title: "Personal Trainer Invoice Template (Free PDF)",
    description:
      "Free personal trainer invoice template for sessions, packs and nutrition plans. Look professional, get paid faster — instant PDF, no signup.",
    h1: "Personal Trainer Invoice Template",
    intro:
      "Bill clients for sessions, packs and programmes with an invoice that matches the professional service you provide. The template includes a 10-session pack, a nutrition plan and an assessment.",
    audience: "personal trainers and coaches",
    include: [
      "Client name and the period or pack covered",
      "Number of sessions and the rate",
      "Programmes or nutrition plans as separate items",
      "Pack expiry date or validity period",
      "Your cancellation policy",
    ],
    tips: [
      "Sell session packs paid in advance — it improves commitment and cash flow.",
      "Show the pack's expiry date on the invoice to avoid disputes later.",
      "Use Due on Receipt terms for one-off sessions.",
    ],
    faqs: [
      {
        q: "Should personal training be paid upfront?",
        a: "Most trainers ask for payment before sessions or sell prepaid packs. It reduces no-shows and saves you chasing payments.",
      },
      {
        q: "Can I invoice a monthly coaching subscription?",
        a: "Yes — add a single line such as “Online coaching — January” and send the invoice at the start of each month.",
      },
    ],
    related: ["tutoring", "consulting", "photography"],
    sample: {
      business: "Peak Form Coaching",
      businessAddress: "9 Fitness Way\nVancouver BC V6B 1A1",
      client: "Emma Rodriguez",
      clientAddress: "1203 Granville St\nVancouver BC V6Z 1M6",
      currency: "CAD",
    },
  },
];

export function getTemplateContent(slug: string): TemplateContent | undefined {
  return TEMPLATE_CONTENT.find((t) => t.slug === slug);
}
