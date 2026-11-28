export type Audience = {
  slug: string;
  name: string;
  navLabel: string;
  headline: string;
  intro: string;
  pains: { before: string; after: string }[];
  products: string[]; // product slugs
  cta: { label: string; message: string };
};

export const audiences: Audience[] = [
  {
    slug: "landlords",
    name: "Landlords",
    navLabel: "For landlords",
    headline: "Run your rentals from your phone, not a notebook.",
    intro:
      "Whether you own one block of flats or a few buildings across town, HomeLink takes the monthly admin off your hands: reminders, receipts, water bills and the question of who still owes what.",
    pains: [
      {
        before: "Typing rent reminders one tenant at a time",
        after: "Reminders go out on schedule, and follow-ups only to tenants who haven't paid",
      },
      {
        before: "Writing receipts in a carbon book",
        after: "A receipt by SMS the moment you record a payment",
      },
      {
        before: "Working out water bills with a calculator",
        after: "Bills calculated from the readings you enter, sent the same day",
      },
      {
        before: "Arrears spread across Excel and memory",
        after: "One list of balances, for every unit, always up to date",
      },
    ],
    products: ["rent-and-tenants", "utility-billing", "mobile-money", "maintenance"],
    cta: { label: "Join the pilot", message: "Hi HomeLink, I'm a landlord and I'd like to join the pilot." },
  },
  {
    slug: "property-managers",
    name: "Property managers & agents",
    navLabel: "For property managers",
    headline: "Manage many owners' buildings without the spreadsheets.",
    intro:
      "Property managers and agents juggle tenants, owners and fundis across many buildings. HomeLink keeps each owner's portfolio separate, each tenant informed and each month's statement ready.",
    pains: [
      {
        before: "A spreadsheet per owner, updated by hand",
        after: "Every building in one place, with each owner's units kept apart",
      },
      {
        before: "Owners calling to ask what came in",
        after: "Monthly statements sent to each owner automatically",
      },
      {
        before: "Repair requests lost in WhatsApp chats",
        after: "One list of open jobs, with costs saved against the unit",
      },
      {
        before: "Empty units advertised one group at a time",
        after: "One listing link to share everywhere, with enquiries in one place",
      },
    ],
    products: ["rent-and-tenants", "owner-reports", "maintenance", "listings", "utility-billing"],
    cta: {
      label: "Talk to us",
      message: "Hi HomeLink, I manage properties for owners and I'd like to learn more.",
    },
  },
  {
    slug: "tenants",
    name: "Tenants",
    navLabel: "For tenants",
    headline: "Clear bills, instant receipts and repairs that get done.",
    intro:
      "When your landlord uses HomeLink, you know what you owe and why, you get a receipt every time you pay, and you can report a problem with one message. You don't need to install anything.",
    pains: [
      {
        before: "Unsure how the water bill was worked out",
        after: "Every bill shows the readings and the units used",
      },
      {
        before: "Paying without a receipt",
        after: "A receipt by SMS for every payment, with your balance",
      },
      {
        before: "Calling the landlord again about the same leak",
        after: "Report it once by message and get told when it's fixed",
      },
    ],
    products: ["rent-and-tenants", "mobile-money", "maintenance"],
    cta: {
      label: "Recommend HomeLink to your landlord",
      message: "Hi HomeLink, I'm a tenant and I'd like my landlord to hear about you.",
    },
  },
];

export function getAudience(slug: string) {
  return audiences.find((a) => a.slug === slug);
}
