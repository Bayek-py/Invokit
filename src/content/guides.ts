/** Long-form guides for /guides/<slug>/ (server-only content). */

export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string };

export interface GuideSection {
  id: string;
  heading: string;
  blocks: Block[];
}

export interface Guide {
  slug: string;
  /** <title> without the " | InvoKit" suffix. */
  title: string;
  /** Short label for links and cards. */
  shortTitle: string;
  description: string;
  h1: string;
  intro: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  sections: GuideSection[];
  faqs?: { q: string; a: string }[];
  cta: { label: string; href: string; text: string };
  related: string[];
  /** Official source readers should check, if any. */
  source?: { label: string; url: string };
}

const PUBLISHED = "2026-12-07";

export const GUIDES: Guide[] = [
  {
    slug: "how-to-create-an-invoice",
    title: "How to Create an Invoice: Step-by-Step Guide",
    shortTitle: "How to create an invoice",
    description:
      "Learn how to create a professional invoice in 7 steps — what to include, how to number it, payment terms, tax and sending it — with a free invoice generator.",
    h1: "How to Create an Invoice (Step-by-Step)",
    intro:
      "A good invoice gets you paid faster. It tells your client exactly what they're paying for, how much, by when and how. Here's how to create one properly, whether it's your first invoice or your thousandth.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "what-is-an-invoice",
        heading: "What is an invoice?",
        blocks: [
          {
            p: "An invoice is a formal request for payment for goods or services you've supplied. It also becomes a record for both businesses' accounts and, where tax applies, evidence of the tax charged. That's why it needs specific details rather than just an amount and a bank account.",
          },
        ],
      },
      {
        id: "step-1",
        heading: "Step 1: Add your business details",
        blocks: [
          {
            p: "Start with who the invoice is from: your business or trading name, address, email and phone number. Add your logo if you have one — it makes the invoice instantly recognisable in a client's inbox.",
          },
          {
            p: "If you're registered for tax, include your tax or business number: an ABN in Australia, a VAT number in the UK, a GST/HST number in Canada or a GSTIN in India.",
          },
        ],
      },
      {
        id: "step-2",
        heading: "Step 2: Add your client's details",
        blocks: [
          {
            p: "Add the client's name (or business name), billing address and the email address of whoever processes payments. For larger clients, ask whether they need a purchase-order (PO) number on the invoice — many accounts teams reject invoices without one.",
          },
        ],
      },
      {
        id: "step-3",
        heading: "Step 3: Give it a number and dates",
        blocks: [
          {
            p: "Every invoice needs a unique number so it can be tracked and referenced in payments. Use a simple sequence such as INV-0001, INV-0002 and never reuse a number.",
          },
          {
            ul: [
              "Invoice date — the date you issue it.",
              "Due date — when payment is expected, based on your payment terms.",
              "Supply date — if the work was done on a different date, some tax rules require it.",
            ],
          },
        ],
      },
      {
        id: "step-4",
        heading: "Step 4: List what you're charging for",
        blocks: [
          {
            p: "Add a line for each product or service with a clear description, the quantity (units, hours, days) and the rate. Specific descriptions — “Website design, 8 page templates” rather than “Design work” — reduce queries and speed up approval.",
          },
        ],
      },
      {
        id: "step-5",
        heading: "Step 5: Add tax and any discount",
        blocks: [
          {
            p: "If you're registered for GST, VAT or sales tax, apply the correct rate and show the tax amount separately. Decide whether your prices are tax-exclusive (tax added on top) or tax-inclusive (tax already in the price). Apply any agreed discount before tax.",
          },
        ],
      },
      {
        id: "step-6",
        heading: "Step 6: Set payment terms and payment details",
        blocks: [
          {
            p: "State when you expect to be paid (for example Net 14 or Due on Receipt) and exactly how: bank details, a payment link or another method. Making it easy to pay is the single biggest thing you can do to get paid on time.",
          },
        ],
      },
      {
        id: "step-7",
        heading: "Step 7: Send it — and keep a copy",
        blocks: [
          {
            p: "Send the invoice as a PDF so the layout can't change and it can't be edited. Email it to the right person, use the invoice number in the subject line, and keep a copy for your records.",
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common invoicing mistakes",
        blocks: [
          {
            ul: [
              "Missing or duplicated invoice numbers.",
              "Vague line items that the client has to query.",
              "No due date, or payment terms that weren't agreed up front.",
              "Forgetting the client's PO number or the right contact.",
              "Charging tax when you aren't registered — or forgetting it when you are.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I create an invoice for free?",
        a: "Yes. InvoKit's invoice generator is free, needs no signup and adds no watermark. Fill in your details and download a PDF.",
      },
      {
        q: "Do I need to be a registered business to send an invoice?",
        a: "No — sole traders and freelancers invoice all the time. But if you're registered for tax you must include the details your tax authority requires, such as your tax number.",
      },
    ],
    cta: {
      label: "Create your invoice now",
      href: "/invoice-generator/",
      text: "Put these steps into practice — fill in the generator and download a professional PDF.",
    },
    related: ["what-to-include-on-an-invoice", "how-to-number-invoices", "invoice-payment-terms"],
  },
  {
    slug: "what-to-include-on-an-invoice",
    title: "What to Include on an Invoice: Complete Checklist",
    shortTitle: "What to include on an invoice",
    description:
      "A complete checklist of what to include on an invoice — required fields, tax details and the extras that get you paid faster, plus country-specific rules.",
    h1: "What to Include on an Invoice: The Complete Checklist",
    intro:
      "Leave something off an invoice and it can be rejected, paid late or, worse, fail to meet tax rules. Use this checklist to make sure every invoice you send is complete.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "checklist",
        heading: "The invoice checklist",
        blocks: [
          {
            table: {
              head: ["Field", "Why it matters"],
              rows: [
                ["The word “Invoice” (or “Tax Invoice”)", "Makes clear it's a request for payment, not a quote."],
                ["Unique invoice number", "Lets both sides track and reference the payment."],
                ["Invoice date", "Starts the clock on your payment terms."],
                ["Your business name, address and contact", "Tells the client who to pay and how to reach you."],
                ["Your tax or business number", "Required on tax invoices in most countries."],
                ["Client name and address", "Identifies who owes the money."],
                ["Description, quantity and rate of each item", "Shows exactly what's being charged."],
                ["Subtotal, tax and total", "Tax should be shown separately where you charge it."],
                ["Due date and payment terms", "Sets clear expectations for when to pay."],
                ["Payment details", "Bank details or a payment link remove friction."],
              ],
            },
          },
        ],
      },
      {
        id: "extras",
        heading: "Extras that get you paid faster",
        blocks: [
          {
            ul: [
              "Your logo and consistent branding — invoices that look professional are taken seriously.",
              "The client's purchase-order number, if they use them.",
              "A short thank-you note.",
              "Late-payment terms, if you've agreed them in your contract.",
              "Multiple ways to pay.",
            ],
          },
        ],
      },
      {
        id: "by-country",
        heading: "Country-specific requirements",
        blocks: [
          {
            p: "Tax rules decide what a valid invoice must contain. If you're registered for tax, check the rules where you operate:",
          },
          {
            ul: [
              "Australia — GST-registered businesses issue tax invoices with specific fields; sales of $1,000 or more must also identify the buyer.",
              "United Kingdom — VAT-registered businesses must show their VAT number, the VAT rate and the VAT amount, among other details.",
              "Canada — the information required on an invoice depends on the sale amount, with thresholds at $100 and $500.",
              "United States — there's no federal invoice law, but state sales tax rules apply where you collect it.",
            ],
          },
          {
            note: "Read the detailed guides for Australian tax invoices, UK VAT invoices and Canadian GST/HST invoices linked below.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is an invoice legally binding?",
        a: "An invoice isn't usually a contract by itself — it's a request for payment under an agreement you already have, whether written or verbal. Clear invoices make that agreement easy to enforce.",
      },
      {
        q: "What's the difference between an invoice and a tax invoice?",
        a: "A tax invoice is an invoice that includes the details your tax authority needs so the buyer can claim back the tax, such as your tax number and the tax amount. Only businesses registered for that tax issue tax invoices.",
      },
    ],
    cta: {
      label: "Open the invoice generator",
      href: "/invoice-generator/",
      text: "InvoKit's layout already includes every field on this checklist — just fill in the blanks.",
    },
    related: ["australian-tax-invoice-requirements", "uk-vat-invoice-requirements", "canada-gst-hst-invoice-requirements"],
  },
  {
    slug: "invoice-payment-terms",
    title: "Invoice Payment Terms Explained (Net 30 & More)",
    shortTitle: "Invoice payment terms explained",
    description:
      "What Net 30, Net 14, Due on Receipt, EOM and 2/10 Net 30 mean — and how to choose payment terms that get you paid on time.",
    h1: "Invoice Payment Terms Explained",
    intro:
      "Payment terms tell your client when and how to pay. Choose them well and you'll spend far less time chasing money. Here's what the common terms mean and how to pick the right ones.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "common-terms",
        heading: "Common payment terms",
        blocks: [
          {
            table: {
              head: ["Term", "What it means"],
              rows: [
                ["Due on Receipt", "Payment is due as soon as the invoice is received."],
                ["Net 7 / Net 14", "Payment is due 7 or 14 days after the invoice date."],
                ["Net 30", "Payment is due 30 days after the invoice date — the most common B2B term."],
                ["Net 60 / Net 90", "Longer terms often requested by large companies."],
                ["EOM (End of Month)", "Payment is due at the end of the month the invoice is issued."],
                ["2/10 Net 30", "A 2% discount if paid within 10 days; otherwise the full amount is due in 30."],
                ["CIA / CWO", "Cash in advance / cash with order — payment before work starts."],
                ["Deposit / milestones", "Part payment up front, with the rest at agreed stages."],
              ],
            },
          },
        ],
      },
      {
        id: "choosing",
        heading: "How to choose your payment terms",
        blocks: [
          {
            ul: [
              "Shorter terms (Due on Receipt, Net 7) suit one-off jobs and consumer clients.",
              "Net 14 to Net 30 is normal for business clients.",
              "Ask for a deposit on large projects or when you're buying materials up front.",
              "Agree terms before you start work and put them in your quote or contract — not just on the invoice.",
            ],
          },
        ],
      },
      {
        id: "late-fees",
        heading: "Late fees and interest",
        blocks: [
          {
            p: "You can usually only charge late fees if they were agreed in advance, and the rules vary by country and state. In the UK, for example, businesses can claim statutory interest on late business-to-business payments at 8% above the Bank of England base rate, plus a fixed recovery sum. Check what applies where you are before adding late fees to your invoices.",
          },
        ],
      },
      {
        id: "stating-terms",
        heading: "How to state terms on an invoice",
        blocks: [
          {
            p: "Show the payment terms and the actual due date — “Net 14, due 21 December 2026” is clearer than “Net 14” alone. InvoKit calculates the due date automatically when you pick a payment term.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does Net 30 mean 30 business days?",
        a: "No. Net 30 normally means 30 calendar days from the invoice date, unless your contract says otherwise.",
      },
      {
        q: "What payment terms should a freelancer use?",
        a: "Many freelancers use Net 7 or Net 14 and take a deposit on new projects. Shorter terms protect your cash flow; just make sure the client agrees to them before work starts.",
      },
    ],
    cta: {
      label: "Create an invoice with terms",
      href: "/invoice-generator/",
      text: "Pick your payment terms and InvoKit sets the due date for you.",
    },
    related: ["how-to-follow-up-on-unpaid-invoices", "how-to-create-an-invoice", "what-to-include-on-an-invoice"],
  },
  {
    slug: "how-to-number-invoices",
    title: "How to Number Invoices: Formats and Best Practice",
    shortTitle: "How to number invoices",
    description:
      "How to number invoices properly — sequential formats, examples like INV-0001 and 2026-001, what to do with cancelled invoices, and tax authority rules.",
    h1: "How to Number Invoices",
    intro:
      "Invoice numbers look like a small detail, but tax authorities and accounts teams rely on them. A clear numbering system keeps your records tidy and makes payments easy to match.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "rules",
        heading: "The three rules of invoice numbering",
        blocks: [
          {
            ol: [
              "Unique — never use the same number twice.",
              "Sequential — each new invoice follows on from the last.",
              "Consistent — stick to one format so numbers are easy to sort and search.",
            ],
          },
        ],
      },
      {
        id: "formats",
        heading: "Invoice number formats (with examples)",
        blocks: [
          {
            table: {
              head: ["Format", "Example", "Good for"],
              rows: [
                ["Simple sequence", "INV-0001, INV-0002", "Most small businesses"],
                ["Year + sequence", "2026-001, 2026-002", "Resetting the count each year"],
                ["Client code + sequence", "ACME-001", "Several invoices per client"],
                ["Project + sequence", "WEB24-03", "Project-based work"],
              ],
            },
          },
          {
            p: "Whatever you choose, keep it short. Some systems limit invoice numbers to 16 characters — India's GST rules, for example.",
          },
        ],
      },
      {
        id: "starting",
        heading: "Can I start at a number other than 1?",
        blocks: [
          {
            p: "Yes. Many businesses start at 100 or 1001 so they don't look brand new. What matters is that numbers keep going up from there without gaps or duplicates.",
          },
        ],
      },
      {
        id: "cancelled",
        heading: "What about mistakes and cancelled invoices?",
        blocks: [
          {
            p: "Don't delete or reuse the number. Keep the original, mark it as void, and issue a corrected invoice with the next number — or issue a credit note against the original. That leaves a clean audit trail.",
          },
        ],
      },
      {
        id: "estimates",
        heading: "Estimates and receipts",
        blocks: [
          {
            p: "Use a separate series for other documents, such as EST-0001 for estimates and REC-0001 for receipts. InvoKit does this automatically and switches EST- to INV- when you convert an estimate into an invoice.",
          },
        ],
      },
    ],
    cta: {
      label: "Start numbering your invoices",
      href: "/invoice-generator/",
      text: "Set your first invoice number and InvoKit keeps the format consistent.",
    },
    related: ["how-to-create-an-invoice", "what-to-include-on-an-invoice", "uk-vat-invoice-requirements"],
  },
  {
    slug: "australian-tax-invoice-requirements",
    title: "Australian Tax Invoice Requirements (ATO Guide)",
    shortTitle: "Australian tax invoice requirements",
    description:
      "What an Australian tax invoice must include under ATO rules — ABN, GST amount, the $82.50 and $1,000 thresholds — with a free GST tax invoice generator.",
    h1: "Australian Tax Invoice Requirements",
    intro:
      "If your business is registered for GST, your customers need a valid tax invoice to claim GST credits. Here's what the ATO requires and how to get it right.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "who",
        heading: "Who needs to issue a tax invoice?",
        blocks: [
          {
            p: "Only businesses registered for GST issue tax invoices. If a customer asks for a tax invoice, you must provide one within 28 days — unless the sale is $82.50 (including GST) or less. GST-registered buyers generally need a tax invoice to claim GST credits on purchases above that amount.",
          },
          {
            p: "If you're not registered for GST, send a regular invoice. Don't call it a tax invoice and don't charge or show GST.",
          },
        ],
      },
      {
        id: "under-1000",
        heading: "Tax invoices for sales under $1,000",
        blocks: [
          { p: "A tax invoice must include enough information to clearly show:" },
          {
            ol: [
              "That it's intended to be a tax invoice (the words “Tax Invoice” are the clearest way).",
              "The seller's identity.",
              "The seller's ABN.",
              "The date the invoice was issued.",
              "A brief description of the items sold, including the quantity (if applicable) and the price.",
              "The GST amount (if any) payable — or, if GST is exactly one-eleventh of the total, a statement such as “Total price includes GST”.",
              "The extent to which each sale on the invoice is taxable.",
            ],
          },
        ],
      },
      {
        id: "over-1000",
        heading: "Tax invoices for sales of $1,000 or more",
        blocks: [
          {
            p: "Include everything above, plus the buyer's identity or ABN. Adding the buyer's name and address on every invoice is a simple habit that keeps you covered.",
          },
        ],
      },
      {
        id: "mixed",
        heading: "Mixed taxable and GST-free sales",
        blocks: [
          {
            p: "If an invoice includes both taxable and GST-free items (for example some basic foods), show which items include GST. A separate line or note for GST-free items keeps it clear.",
          },
        ],
      },
      {
        id: "with-invokit",
        heading: "Creating an Australian tax invoice with InvoKit",
        blocks: [
          {
            p: "Open the Australian invoice generator and it's pre-set with AUD, 10% GST, an “ABN” label and the “Tax Invoice” heading. Add your ABN and the buyer's details, and the GST amount is calculated and shown separately.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need an ABN on every invoice?",
        a: "If you're GST-registered, your ABN must be on every tax invoice. Even if you're not, quote your ABN on invoices to businesses — otherwise they may have to withhold 47% of payments over $75 (excluding GST).",
      },
      {
        q: "When do I have to register for GST?",
        a: "When your GST turnover is $75,000 or more a year ($150,000 for non-profits). Taxi and ride-share drivers must register regardless of turnover.",
      },
    ],
    cta: {
      label: "Create an Australian tax invoice",
      href: "/invoice-generator/?region=au",
      text: "Pre-set with AUD, 10% GST, your ABN and the “Tax Invoice” heading.",
    },
    related: ["what-to-include-on-an-invoice", "how-to-number-invoices", "invoice-payment-terms"],
    source: { label: "ATO — Tax invoices", url: "https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices" },
  },
  {
    slug: "uk-vat-invoice-requirements",
    title: "UK VAT Invoice Requirements (HMRC Guide)",
    shortTitle: "UK VAT invoice requirements",
    description:
      "What a UK VAT invoice must include under HMRC rules — full, simplified and modified invoices, VAT rates and the £90,000 threshold — with a free generator.",
    h1: "UK VAT Invoice Requirements",
    intro:
      "If you're VAT-registered in the UK, you must issue VAT invoices to VAT-registered customers. HMRC sets out exactly what they must contain. Here's the checklist.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "full",
        heading: "What a full VAT invoice must show",
        blocks: [
          {
            ul: [
              "A unique invoice number that follows on from the last one.",
              "Your business name and address.",
              "Your VAT registration number.",
              "The invoice date.",
              "The time of supply (tax point), if it's different from the invoice date.",
              "Your customer's name or trading name, and address.",
              "A description of the goods or services.",
              "For each item: the unit price or rate excluding VAT, the quantity, the VAT rate and the total excluding VAT.",
              "Any discount.",
              "The total amount of VAT charged.",
            ],
          },
        ],
      },
      {
        id: "simplified",
        heading: "Simplified VAT invoices (£250 or less)",
        blocks: [
          {
            p: "Retailers can issue a simplified invoice when the total, including VAT, is £250 or less. It needs your business name and address, VAT number, time of supply, a description of the goods or services, the VAT rate for each item and the total including VAT.",
          },
          {
            p: "For retail sales over £250 with VAT-inclusive prices, you can issue a modified invoice showing VAT-inclusive totals, as long as you also show the total excluding VAT and the total VAT.",
          },
        ],
      },
      {
        id: "rates",
        heading: "UK VAT rates",
        blocks: [
          {
            table: {
              head: ["Rate", "%", "Applies to"],
              rows: [
                ["Standard", "20%", "Most goods and services"],
                ["Reduced", "5%", "Some goods and services, e.g. domestic energy"],
                ["Zero", "0%", "Zero-rated goods, e.g. most food and children's clothes"],
              ],
            },
          },
        ],
      },
      {
        id: "registration",
        heading: "Do you need to register for VAT?",
        blocks: [
          {
            p: "You must register when your VAT-taxable turnover goes over £90,000 in a rolling 12-month period, or you expect it to in the next 30 days. Below the threshold you can register voluntarily. If you aren't registered, you can't charge VAT and shouldn't show a VAT number on your invoices.",
          },
        ],
      },
      {
        id: "records",
        heading: "Keeping records",
        blocks: [
          {
            p: "Keep copies of all sales and purchase invoices — usually for at least 6 years. PDF invoices make this easy to store digitally.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can I send VAT invoices as PDFs?",
        a: "Yes. Electronic invoices are fine as long as they contain the required information and your customer agrees to receive them that way.",
      },
      {
        q: "Do I have to issue a VAT invoice to consumers?",
        a: "You only have to issue VAT invoices to VAT-registered customers. For consumers a receipt or simplified invoice is usually enough, though many businesses issue a full invoice anyway.",
      },
    ],
    cta: {
      label: "Create a UK VAT invoice",
      href: "/invoice-generator/?region=uk",
      text: "Pre-set with GBP, 20% VAT and a “VAT No.” field.",
    },
    related: ["what-to-include-on-an-invoice", "how-to-number-invoices", "invoice-payment-terms"],
    source: { label: "GOV.UK — Record keeping for VAT (VAT Notice 700/21)", url: "https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" },
  },
  {
    slug: "canada-gst-hst-invoice-requirements",
    title: "Canada GST/HST Invoice Requirements (CRA Guide)",
    shortTitle: "Canada GST/HST invoice requirements",
    description:
      "What a Canadian invoice must include for GST/HST — the $100 and $500 thresholds, your Business Number, and GST, HST and PST rates by province.",
    h1: "Canada GST/HST Invoice Requirements",
    intro:
      "In Canada, what your invoice must show depends on how much the sale is for. Get it right and your GST/HST-registered customers can claim input tax credits without problems.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "thresholds",
        heading: "Information required by sale amount",
        blocks: [
          {
            table: {
              head: ["Total sale", "What the invoice must include"],
              rows: [
                ["Under $100", "Your business or trading name, the invoice date, and the total amount paid or payable."],
                [
                  "$100 to $499.99",
                  "All of the above, plus your GST/HST registration number, and the total GST/HST charged (or a statement that it's included, with the rate). If some items are taxable and others aren't, show which.",
                ],
                [
                  "$500 or more",
                  "All of the above, plus the buyer's name or trading name (or their authorised agent), a brief description of the goods or services, and the payment terms.",
                ],
              ],
            },
          },
        ],
      },
      {
        id: "rates",
        heading: "GST, HST and PST rates by province",
        blocks: [
          {
            table: {
              head: ["Province / territory", "Sales tax"],
              rows: [
                ["Ontario", "13% HST"],
                ["Nova Scotia", "14% HST (from April 1, 2025)"],
                ["New Brunswick, Newfoundland and Labrador, Prince Edward Island", "15% HST"],
                ["Alberta, Northwest Territories, Nunavut, Yukon", "5% GST"],
                ["British Columbia", "5% GST + 7% PST"],
                ["Manitoba", "5% GST + 7% RST"],
                ["Saskatchewan", "5% GST + 6% PST"],
                ["Quebec", "5% GST + 9.975% QST"],
              ],
            },
          },
          {
            note: "Provincial sales taxes (PST, RST, QST) are separate from GST/HST and have their own registration and invoicing rules. Rates can change — confirm current rates with the CRA or your province.",
          },
        ],
      },
      {
        id: "registration",
        heading: "When to register for GST/HST",
        blocks: [
          {
            p: "Most businesses must register once their worldwide taxable supplies exceed $30,000 in a single calendar quarter or over four consecutive quarters. Below that you're a small supplier and registration is optional.",
          },
        ],
      },
      {
        id: "with-invokit",
        heading: "Creating a Canadian invoice with InvoKit",
        blocks: [
          {
            p: "The Canadian generator opens in CAD with 5% GST and a “GST/HST No.” field. If you charge HST, change the rate to your province's (13%, 14% or 15%). For PST or QST, note the separate tax on the invoice or include it in a custom rate.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a Business Number (BN) on an invoice?",
        a: "Your GST/HST registration number is your nine-digit Business Number followed by RT and four digits, for example 123456789 RT0001. It's required on invoices of $100 or more.",
      },
      {
        q: "Do I charge GST or HST?",
        a: "Generally it depends on where the supply is made — usually where your customer is located. Customers in Ontario are charged 13% HST, while customers in Alberta are charged 5% GST.",
      },
    ],
    cta: {
      label: "Create a Canadian invoice",
      href: "/invoice-generator/?region=ca",
      text: "Pre-set with CAD, 5% GST and a GST/HST number field — change the rate for HST provinces.",
    },
    related: ["what-to-include-on-an-invoice", "invoice-payment-terms", "how-to-number-invoices"],
    source: { label: "Canada.ca — Input tax credits: information required on invoices", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/calculate-prepare-report/input-tax-credit.html" },
  },
  {
    slug: "how-to-follow-up-on-unpaid-invoices",
    title: "How to Follow Up on an Unpaid Invoice (+ Templates)",
    shortTitle: "How to follow up on an unpaid invoice",
    description:
      "A polite, step-by-step process for chasing unpaid invoices — reminder timeline, email templates you can copy, and what to do if a client still won't pay.",
    h1: "How to Follow Up on an Unpaid Invoice",
    intro:
      "Most late payments come down to a busy client or a lost email, not bad intent. A friendly, consistent follow-up process gets the majority of invoices paid without damaging the relationship.",
    published: PUBLISHED,
    updated: PUBLISHED,
    sections: [
      {
        id: "timeline",
        heading: "A follow-up timeline that works",
        blocks: [
          {
            table: {
              head: ["When", "What to send"],
              rows: [
                ["3 days before due", "A friendly heads-up that the invoice is due soon."],
                ["On the due date", "A short reminder with the invoice attached again."],
                ["7 days overdue", "A polite but direct note asking when payment will be made."],
                ["14–30 days overdue", "A firmer email or a phone call. Mention any agreed late fees."],
                ["30+ days overdue", "A final notice stating the next steps you'll take."],
              ],
            },
          },
        ],
      },
      {
        id: "templates",
        heading: "Email templates you can copy",
        blocks: [
          {
            p: "Friendly reminder — “Hi Sam, just a quick reminder that invoice INV-1024 for $1,250 is due on Friday. I've attached it again for convenience. Thanks!”",
          },
          {
            p: "Overdue — “Hi Sam, invoice INV-1024 for $1,250 was due on 15 December and still shows as unpaid. Could you let me know when I can expect payment? Bank details are on the attached invoice.”",
          },
          {
            p: "Final notice — “Hi Sam, invoice INV-1024 is now 30 days overdue. Please arrange payment by 20 January. If I don't receive it by then, I'll need to pause further work and take next steps to recover the amount.”",
          },
        ],
      },
      {
        id: "prevent",
        heading: "How to prevent late payments",
        blocks: [
          {
            ul: [
              "Agree payment terms in writing before you start.",
              "Invoice promptly — as soon as the work is delivered.",
              "Take deposits on new or large projects.",
              "Put clear payment details on every invoice and offer more than one way to pay.",
              "Send invoices to the accounts team as well as your contact.",
            ],
          },
        ],
      },
      {
        id: "escalate",
        heading: "If a client still won't pay",
        blocks: [
          {
            p: "Pause further work until the account is settled. If that doesn't work, a formal letter of demand, a debt-collection agency or your local small-claims process are the usual next steps. In the UK, businesses can also claim statutory interest and fixed compensation on late business-to-business payments.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How soon should I follow up on an unpaid invoice?",
        a: "Send a gentle reminder on the due date and follow up again about a week later. Prompt, polite reminders are far more effective than waiting months.",
      },
      {
        q: "Can I charge a late fee?",
        a: "Usually only if it was agreed in your contract or terms before the work started, and within what local law allows. Check the rules where you operate.",
      },
    ],
    cta: {
      label: "Re-send a clean invoice",
      href: "/invoice-generator/",
      text: "Your draft is saved in your browser — reopen it and download a fresh PDF to attach to your reminder.",
    },
    related: ["invoice-payment-terms", "how-to-create-an-invoice", "what-to-include-on-an-invoice"],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
