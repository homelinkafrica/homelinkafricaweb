// The HomeLink product suite. Add, rename or re-stage products here;
// the home page, product pages, navigation, footer and sitemap all read from this list.

export type Status = "live" | "building" | "planned";

export const statusLabel: Record<Status, string> = {
  live: "Live in pilot",
  building: "In development",
  planned: "Planned",
};

export type StageId = "find" | "run" | "collect" | "report";

export const stages: { id: StageId; name: string; blurb: string }[] = [
  { id: "find", name: "Fill vacant units", blurb: "Advertise units and choose good tenants." },
  { id: "run", name: "Run the property", blurb: "Tenants, rent, bills and repairs, day to day." },
  { id: "collect", name: "Get paid", blurb: "Collect rent the way tenants already pay." },
  { id: "report", name: "See the numbers", blurb: "Know what came in, what went out, and why." },
];

export type Visual =
  | "ledger"
  | "bill"
  | "payment"
  | "ticket"
  | "listing"
  | "lease"
  | "statement"
  | "assistant";

export type Product = {
  slug: string;
  name: string;
  stage: StageId;
  status: Status;
  icon: Visual;
  visual: Visual;
  short: string;
  headline: string;
  summary: string;
  features: { title: string; body: string }[];
};

export const products: Product[] = [
  {
    slug: "rent-and-tenants",
    name: "Rent & tenants",
    stage: "run",
    status: "live",
    icon: "ledger",
    visual: "ledger",
    short: "Every tenant, unit and balance in one place, with reminders and receipts sent for you.",
    headline: "Know who has paid, without opening a notebook.",
    summary:
      "Rent & tenants is the heart of HomeLink. Keep every unit, tenant and payment in one ledger, and let HomeLink send reminders before rent is due and receipts the moment a payment is recorded.",
    features: [
      {
        title: "Tenant and unit records",
        body: "Names, phone numbers, rent amounts and move-in dates for every unit, imported from your Excel sheet.",
      },
      {
        title: "Reminders that send themselves",
        body: "Tenants get an SMS before the due date, and a follow-up only if they haven't paid.",
      },
      {
        title: "A receipt for every payment",
        body: "Record a mobile money, cash or bank payment and the tenant gets a receipt with their new balance.",
      },
      {
        title: "Arrears at a glance",
        body: "See who owes what, and for how long, across all your buildings.",
      },
    ],
  },
  {
    slug: "utility-billing",
    name: "Utility billing",
    stage: "run",
    status: "live",
    icon: "bill",
    visual: "bill",
    short: "Turn meter readings into water and power bills for each unit, sent the same day.",
    headline: "Meter readings in, bills out, in minutes.",
    summary:
      "Enter this month's meter readings on your phone. HomeLink works out what each unit owes and sends every tenant a clear bill showing the readings, the units used and the amount due.",
    features: [
      {
        title: "Readings from your phone",
        body: "Walk the building and enter each reading as you go. Last month's reading is already filled in.",
      },
      {
        title: "Sub-meters or shared meters",
        body: "Bill each unit from its own meter, or split a shared bill by unit or number of occupants.",
      },
      {
        title: "Bills tenants can check",
        body: "Every bill shows the previous and current reading, so there's nothing to argue about.",
      },
      {
        title: "Added to the rent balance",
        body: "Utility charges join the tenant's balance, so one payment can cover rent and bills.",
      },
    ],
  },
  {
    slug: "mobile-money",
    name: "Mobile money collection",
    stage: "collect",
    status: "building",
    icon: "payment",
    visual: "payment",
    short: "Tenants pay rent by mobile money, and each payment is matched to the right unit.",
    headline: "Rent paid by mobile money, matched to the right tenant.",
    summary:
      "Tenants already pay by mobile money. HomeLink will give each tenant a simple way to pay, recognise who paid for which unit, and update the ledger and send a receipt without you lifting a finger.",
    features: [
      {
        title: "Pay from any phone",
        body: "Tenants pay with MTN Mobile Money or Airtel Money, including from basic phones.",
      },
      {
        title: "Matched automatically",
        body: "Every payment lands on the right tenant's balance. No more screenshots to reconcile.",
      },
      {
        title: "Part payments handled",
        body: "Tenants can pay in instalments, and the balance updates after each one.",
      },
      {
        title: "Instant receipts",
        body: "The tenant gets a receipt seconds after paying, and you get a notification.",
      },
    ],
  },
  {
    slug: "maintenance",
    name: "Maintenance requests",
    stage: "run",
    status: "planned",
    icon: "ticket",
    visual: "ticket",
    short: "Tenants report problems by SMS or WhatsApp, and you track every job until it's fixed.",
    headline: "Every leaking tap, tracked until it's fixed.",
    summary:
      "Tenants report a problem with a message and a photo. You see every open job in one list, assign it to your plumber or electrician, and the tenant hears back when it's done.",
    features: [
      {
        title: "Report with a message",
        body: "Tenants describe the problem by SMS or WhatsApp, with a photo if they have one.",
      },
      {
        title: "One list of open jobs",
        body: "See what's open, who's on it and how long it has waited.",
      },
      {
        title: "Your own fundis",
        body: "Send the job to the plumber or electrician you already use.",
      },
      {
        title: "Costs on record",
        body: "Repair costs are saved against the unit and show up in your reports.",
      },
    ],
  },
  {
    slug: "listings",
    name: "Vacancy listings",
    stage: "find",
    status: "planned",
    icon: "listing",
    visual: "listing",
    short: "Publish vacant units with photos and get enquiries straight to your WhatsApp.",
    headline: "Fill empty units faster.",
    summary:
      "When a unit falls vacant, publish it in a few taps with photos, rent and location. Share one link on WhatsApp and social media, and receive enquiries in one place.",
    features: [
      {
        title: "Listing in a few taps",
        body: "Photos, rent, deposit and location, taken from the unit you already have in HomeLink.",
      },
      {
        title: "One link to share",
        body: "Post it to WhatsApp groups, Facebook or anywhere else tenants look.",
      },
      {
        title: "Enquiries in one place",
        body: "Every interested person, with their number, ready for you to call back.",
      },
      {
        title: "Know your empty units",
        body: "See how long each unit has been vacant and what it's costing you.",
      },
    ],
  },
  {
    slug: "applications-and-leases",
    name: "Applications & leases",
    stage: "find",
    status: "planned",
    icon: "lease",
    visual: "lease",
    short: "Collect applications, check details and sign tenancy agreements from a phone.",
    headline: "From application to signed agreement, on a phone.",
    summary:
      "Prospective tenants apply from a link. You review their details and references, then send a tenancy agreement they can accept on their phone, stored safely with the unit.",
    features: [
      {
        title: "Simple applications",
        body: "Applicants share contact details, work and references from one form.",
      },
      {
        title: "Your agreement template",
        body: "Use your own tenancy terms. HomeLink fills in the names, unit, rent and dates.",
      },
      {
        title: "Accepted on a phone",
        body: "Tenants read and accept the agreement without printing anything.",
      },
      {
        title: "Stored with the unit",
        body: "Find any tenant's agreement in seconds, years later.",
      },
    ],
  },
  {
    slug: "owner-reports",
    name: "Owner reports & accounts",
    stage: "report",
    status: "planned",
    icon: "statement",
    visual: "statement",
    short: "Monthly statements, expenses and income summaries, ready for owners or your accountant.",
    headline: "A monthly statement that writes itself.",
    summary:
      "Every payment, bill and repair already lives in HomeLink, so the monthly statement is ready when the month ends. Property managers can send each owner their own statement.",
    features: [
      {
        title: "Income and expenses",
        body: "Rent, utilities, repairs and other costs for each building, month by month.",
      },
      {
        title: "Statements for owners",
        body: "Property managers send each owner a clear statement for their buildings only.",
      },
      {
        title: "Ready for your accountant",
        body: "Export the year to a spreadsheet when it's time to file.",
      },
      {
        title: "Occupancy over time",
        body: "See which units stay full and which keep falling vacant.",
      },
    ],
  },
  {
    slug: "assistant",
    name: "HomeLink Assistant",
    stage: "report",
    status: "planned",
    icon: "assistant",
    visual: "assistant",
    short: "Ask questions about your properties in plain language and get answers from your own records.",
    headline: "Ask your records a question.",
    summary:
      "The Assistant answers questions about your properties from your own HomeLink records: who is behind on rent, what a building earned last quarter, or which units need attention. It can also draft messages to tenants for you to approve.",
    features: [
      {
        title: "Plain-language questions",
        body: "Ask \"Who is behind on rent?\" and get a list, not a report to dig through.",
      },
      {
        title: "Drafts you approve",
        body: "Have it draft a reminder or notice. Nothing is sent until you say so.",
      },
      {
        title: "Spots what needs attention",
        body: "A short weekly summary of arrears, open repairs and vacant units.",
      },
      {
        title: "Your data stays yours",
        body: "Answers come from your records only, and are never shared with other landlords.",
      },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
