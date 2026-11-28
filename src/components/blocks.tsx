import Link from "next/link";
import type { ReactNode } from "react";
import { products, stages, type Product } from "@/content/products";
import { whatsappHref } from "@/lib/site";
import { Button, Container, Status } from "./ui";

/** Products as a ruled grid: one cell per product, separated by hairlines rather than cards. */
export function ProductGrid({ items, columns = 4 }: { items: Product[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    // Each cell draws its own right and bottom rule, so an incomplete last row simply ends.
    <ul className={`grid border-t border-l border-line ${cols}`}>
      {items.map((p) => (
        <li key={p.slug} className="border-r border-b border-line bg-white">
          <Link href={`/products/${p.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-[#fafbfa]">
            <h3 className="font-semibold tracking-[-0.01em]">{p.name}</h3>
            <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{p.short}</p>
            <Status status={p.status} className="mt-5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The suite organised by the life of a rental. */
export function SuiteTable() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {stages.map((stage) => {
        const items = products.filter((p) => p.stage === stage.id);
        return (
          <div key={stage.id} className="grid gap-6 py-8 md:grid-cols-[16rem_1fr] md:gap-10">
            <div>
              <h3 className="font-semibold tracking-[-0.01em]">{stage.name}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">{stage.blurb}</p>
            </div>
            <ul className="divide-y divide-line">
              {items.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="group grid gap-1 py-3 first:pt-0 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-medium group-hover:text-brand">{p.name}</span>
                    <span className="text-[0.9375rem] text-muted">{p.short}</span>
                    <Status status={p.status} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({
  title = "Start with the rent book. Grow into the suite.",
  body = "Pilot landlords start with Rent & tenants and Utility billing, set up for them, free for two months.",
  message,
  label = "Join the pilot",
}: {
  title?: string;
  body?: string;
  message?: string;
  label?: string;
}) {
  return (
    <section className="bg-ink text-white">
      <Container className="grid gap-10 py-20 md:grid-cols-[1.3fr_1fr] md:items-end md:py-24">
        <div>
          <h2 className="text-[1.9rem] leading-[1.12] font-semibold tracking-[-0.035em] text-balance sm:text-[2.5rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-[1.0625rem] text-white/60">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button href={whatsappHref(message)} variant="inverse" size="lg">
            {label}
          </Button>
          <Button href="/contact" variant="inverse-ghost" size="lg">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function PageHero({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="pt-16 pb-14 md:pt-24 md:pb-20">
      <Container>
        <h1 className="max-w-3xl text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.045em] text-balance sm:text-[3.5rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-[1.125rem] leading-relaxed text-muted text-pretty">{intro}</p>
        {children}
      </Container>
    </section>
  );
}

/** A short list of facts separated by vertical rules. */
export function FactRow({ items }: { items: { title: string; body: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((f) => (
        <div key={f.title} className="bg-white py-6 sm:px-6 lg:first:pl-0">
          <dt className="font-medium">{f.title}</dt>
          <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{f.body}</dd>
        </div>
      ))}
    </dl>
  );
}
