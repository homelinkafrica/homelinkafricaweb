import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/blocks";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "HomeLink Africa is building property management software for East Africa's landlords, property managers and tenants, starting in Kampala.",
};

const beliefs = [
  {
    title: "Start from the phone in people's hands",
    body: "Landlords run their buildings from a phone, and many tenants have a basic one. Everything we build works there first.",
  },
  {
    title: "Fit the way money moves",
    body: "Rent here is paid by mobile money, cash and bank transfer, often in parts. Our tools treat all of it as normal.",
  },
  {
    title: "Do the setup for people",
    body: "Nobody should retype years of records. We move landlords' records across for them.",
  },
  {
    title: "Build with the people using it",
    body: "Every product starts from a real landlord's month. We ship small, listen and improve.",
  },
];

const path = [
  { place: "Kampala", body: "Where we started, piloting with landlords in their own buildings.", now: true },
  { place: "Across Uganda", body: "Landlords and property managers in other towns." },
  { place: "Kenya", body: "The next market, with its own mobile money and utilities." },
  { place: "East Africa", body: "Tanzania, Rwanda and beyond." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Professional property tools, made for East Africa"
        intro="HomeLink Africa combines what good property software does everywhere with how renting actually works here: mobile money, SMS, shared meters, and landlords who manage it all from a phone."
      />

      <section className="border-t border-line py-20 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Why we started</h2>
          <div className="max-w-2xl space-y-4 text-[1.0625rem] leading-relaxed text-ink-2">
            <p>
              HomeLink began with a landlord in Kampala who sent every rent reminder, receipt and water bill by hand,
              and kept her accounts in an Excel sheet. She is far from alone.
            </p>
            <p>
              Most landlords across the region run their buildings the same way, because software built elsewhere
              doesn&apos;t fit how rent is paid and how tenants are reached here. We&apos;re building the tools that do.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">What we believe</h2>
          <dl className="grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-2">
            {beliefs.map((b) => (
              <div key={b.title} className="bg-white p-6">
                <dt className="font-medium">{b.title}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{b.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <div>
            <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Where we&apos;re going</h2>
            <p className="mt-2 text-muted">Uganda first, then the rest of East Africa.</p>
          </div>
          <ol className="relative space-y-8 border-l border-line pl-8">
            {path.map((p) => (
              <li key={p.place} className="relative">
                <span
                  className={`absolute top-[0.45rem] -left-[2.32rem] h-2.5 w-2.5 rounded-full ring-4 ring-white ${p.now ? "bg-brand" : "bg-line-strong"}`}
                  aria-hidden="true"
                />
                <h3 className="font-medium">
                  {p.place}
                  {p.now && <span className="ml-2 text-[0.8125rem] font-normal text-brand">Now</span>}
                </h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand
        title="Help us build it"
        body="If you own, manage or rent property in East Africa, we'd like to hear how your month goes."
        message="Hi HomeLink, I'd like to share how I manage my property."
        label="Talk to us"
      />
    </>
  );
}
