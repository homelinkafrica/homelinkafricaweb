import Link from "next/link";
import { audiences } from "@/content/audiences";
import { getProduct, products } from "@/content/products";
import { CtaBand, FactRow, ProductGrid } from "@/components/blocks";
import { DashboardMock, ProductVisual, Showcase, TenantPhoneMock } from "@/components/mockups";
import { Button, Container, SectionHeading, Status } from "@/components/ui";
import { whatsappLink } from "@/lib/site";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* A faint grid behind the hero, fading out: structure without decoration. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-[size:64px_64px] opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <Container className="relative pt-20 md:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-white py-1 pr-3 pl-1 text-[0.8125rem] text-ink-2 ring-1 ring-line hover:ring-line-strong"
          >
            <span className="rounded-full bg-brand-soft px-2 py-0.5 font-medium text-brand-dark">Pilot</span>
            Now onboarding landlords in Kampala
          </Link>
          <h1 className="mt-7 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.05em] text-balance sm:text-[4.25rem]">
            Property management, built for East Africa
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[1.125rem] leading-relaxed text-muted text-pretty">
            Rent, utility bills, payments and repairs in one place for landlords and property managers.
            Tenants are kept up to date by SMS, on any phone.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href={whatsappLink} size="lg">
              Join the pilot
            </Button>
            <Button href="/products" variant="secondary" size="lg">
              Explore the products
            </Button>
          </div>
        </div>

        <div className="relative mt-16 md:mt-20">
          <div className="[mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
            <DashboardMock />
          </div>
        </div>
      </Container>
    </section>
  );
}

const facts = [
  { title: "SMS on any phone", body: "Tenants need no app and no smartphone." },
  { title: "Made for mobile money", body: "Record MoMo, cash and bank payments alike." },
  { title: "Priced in shillings", body: "One flat monthly price a single building can afford." },
  { title: "Set up for you", body: "Send us your Excel sheet. We bring it across." },
];

function Facts() {
  return (
    <section className="border-b border-line">
      <Container>
        <FactRow items={facts} />
      </Container>
    </section>
  );
}

function Suite() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="One platform for the whole rental"
            intro="Every product shares the same units, tenants and balances, so each one you add makes the rest more useful."
          />
          <Button href="/products" variant="secondary" className="self-start md:self-auto">
            See all products
          </Button>
        </div>
        <div className="mt-12">
          <ProductGrid items={products} />
        </div>
      </Container>
    </section>
  );
}

function Spotlight({ slug, reverse = false }: { slug: string; reverse?: boolean }) {
  const p = getProduct(slug)!;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div className={reverse ? "lg:order-2" : ""}>
        <div className="flex items-center gap-3 text-[0.875rem]">
          <span className="font-medium text-brand">{p.name}</span>
          <Status status={p.status} />
        </div>
        <h3 className="mt-4 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance sm:text-[2.125rem]">
          {p.headline}
        </h3>
        <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-muted">{p.summary}</p>
        <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
          {p.features.map((f) => (
            <div key={f.title}>
              <dt className="font-medium">{f.title}</dt>
              <dd className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{f.body}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Showcase className={reverse ? "lg:order-1" : ""}>
        <ProductVisual visual={p.visual} />
      </Showcase>
    </div>
  );
}

function LiveNow() {
  return (
    <section className="border-t border-line bg-[#fafbfa] py-24 md:py-32">
      <Container>
        <SectionHeading
          title="Available today in the pilot"
          intro="Pilot landlords start with the two jobs that take the most time each month."
        />
        <div className="mt-16 space-y-24 md:space-y-28">
          <Spotlight slug="rent-and-tenants" />
          <Spotlight slug="utility-billing" reverse />
        </div>
      </Container>
    </section>
  );
}

function Tenants() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid items-center gap-14 md:grid-cols-[1fr_20rem] lg:grid-cols-[1fr_22rem] lg:gap-24">
        <div>
          <SectionHeading
            title="Tenants get clear messages, not another app"
            intro="Reminders, bills and receipts arrive as ordinary SMS from your building's name. Every bill shows the meter readings, and every receipt shows the new balance, so there is less to argue about."
          />
          <ul className="mt-10 max-w-lg divide-y divide-line border-y border-line text-[0.9375rem]">
            <li className="flex justify-between gap-6 py-3"><span className="font-medium">Before the due date</span><span className="text-muted">Rent reminder</span></li>
            <li className="flex justify-between gap-6 py-3"><span className="font-medium">After meter readings</span><span className="text-muted">Water or power bill</span></li>
            <li className="flex justify-between gap-6 py-3"><span className="font-medium">When a payment is recorded</span><span className="text-muted">Receipt with balance</span></li>
            <li className="flex justify-between gap-6 py-3"><span className="font-medium">If still unpaid</span><span className="text-muted">A polite follow-up</span></li>
          </ul>
        </div>
        <TenantPhoneMock className="mx-auto w-full max-w-[20rem]" />
      </Container>
    </section>
  );
}

function Audiences() {
  return (
    <section className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeading title="Made for everyone around a rental" />
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {audiences.map((a) => (
            <div key={a.slug} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <h3 className="text-[0.875rem] font-medium text-brand">{a.name}</h3>
              <p className="mt-3 text-[1.25rem] leading-snug font-semibold tracking-[-0.02em] text-balance">{a.headline}</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{a.intro}</p>
              <Button href={`/solutions/${a.slug}`} variant="link" className="mt-5 text-[0.9375rem]">
                {a.navLabel}
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <Suite />
      <LiveNow />
      <Tenants />
      <Audiences />
      <CtaBand />
    </>
  );
}
