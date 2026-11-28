import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/blocks";
import { Button, Container, Tick } from "@/components/ui";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Founding landlord pricing: free for ${site.pricing.pilotMonths} months, then ${site.pricing.monthly} a month. Free for tenants.`,
};

const p = site.pricing;

const plans = [
  {
    name: "Founding landlord",
    price: p.monthly,
    unit: "per month",
    note: `Free for the first ${p.pilotMonths} months`,
    body: "For landlords with one or a few buildings. Your price stays the same for as long as you stay.",
    features: [
      `Up to ${p.maxUnits} units`,
      "Rent & tenants and Utility billing",
      "SMS to your tenants included",
      "We import your records for you",
      "New products as they launch in the pilot",
    ],
    cta: { label: "Join the pilot", message: "Hi HomeLink, I'd like the founding landlord plan." },
    featured: true,
  },
  {
    name: "Property managers",
    price: "Custom",
    unit: "",
    note: "Priced per unit",
    body: "For agents and managers running buildings for several owners.",
    features: [
      "Unlimited units and buildings",
      "Separate portfolios for each owner",
      "Owner statements as they launch",
      "Access for your staff",
      "Help moving every building across",
    ],
    cta: { label: "Talk to us", message: "Hi HomeLink, I manage properties and I'd like a quote." },
    featured: false,
  },
  {
    name: "Tenants",
    price: "Free",
    unit: "",
    note: "Always",
    body: "Tenants never pay for HomeLink and never need to install anything.",
    features: ["Reminders and bills by SMS", "A receipt for every payment", "Report repairs by message"],
    cta: { label: "Recommend your landlord", message: "Hi HomeLink, I'm a tenant and I'd like my landlord to hear about you." },
    featured: false,
  },
];

const faqs = [
  {
    q: "What does the free pilot include?",
    a: `Everything in the founding landlord plan for ${p.pilotMonths} months. We set up your buildings, you use HomeLink alongside your current records, and at the end you decide whether to continue.`,
  },
  {
    q: "Is SMS really included?",
    a: `Yes. On the founding plan, the reminders, bills and receipts HomeLink sends to your tenants are included for up to ${p.maxUnits} units.`,
  },
  { q: "How do I pay?", a: "Monthly, by mobile money or bank transfer." },
  { q: "What happens if I stop?", a: "You can stop at the end of any month, and we give you all your records as a spreadsheet." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Simple pricing, in shillings"
        intro="One flat price for landlords, a quote for property managers, and nothing at all for tenants."
      />

      <section className="pb-24 md:pb-28">
        <Container className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-xl bg-white p-7 ${
                plan.featured ? "ring-2 ring-ink" : "ring-1 ring-line"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-medium">{plan.name}</h2>
                {plan.featured && (
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[0.75rem] font-medium text-brand-dark">Pilot</span>
                )}
              </div>
              <p className="mt-6 text-[2.25rem] leading-none font-semibold tracking-[-0.04em]">
                {plan.price}
                {plan.unit && <span className="ml-2 text-[0.9375rem] font-normal tracking-normal text-muted">{plan.unit}</span>}
              </p>
              <p className="mt-2 text-[0.875rem] text-muted">{plan.note}</p>
              <p className="mt-6 border-t border-line pt-6 text-[0.9375rem] leading-relaxed text-ink-2">{plan.body}</p>
              <ul className="mt-5 flex-1 space-y-2.5 text-[0.9375rem]">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Tick className="text-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button href={whatsappHref(plan.cta.message)} variant={plan.featured ? "primary" : "secondary"} className="mt-8 w-full">
                {plan.cta.label}
              </Button>
            </div>
          ))}
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Questions about pricing</h2>
          <dl className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <div key={f.q} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:gap-8">
                <dt className="font-medium">{f.q}</dt>
                <dd className="leading-relaxed text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
