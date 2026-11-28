import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, stages, statusLabel } from "@/content/products";
import { audiences } from "@/content/audiences";
import { CtaBand, ProductGrid } from "@/components/blocks";
import { ProductVisual, Showcase } from "@/components/mockups";
import { Button, Container, Status } from "@/components/ui";
import { whatsappHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: p.short };
}

const statusNote = {
  live: "Available to pilot landlords today.",
  building: "In development. Pilot landlords get it first.",
  planned: "Planned. Tell us if you need it and we'll let you know when it's ready.",
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const stage = stages.find((s) => s.id === p.stage)!;
  const forWhom = audiences.filter((a) => a.products.includes(p.slug));
  const related = products
    .filter((x) => x.slug !== p.slug && x.stage === p.stage)
    .concat(products.filter((x) => x.slug !== p.slug && x.stage !== p.stage && x.status === "live"))
    .slice(0, 3);

  const cta =
    p.status === "live"
      ? { label: "Join the pilot", message: `Hi HomeLink, I'd like to try ${p.name}.` }
      : { label: "Get notified", message: `Hi HomeLink, please let me know when ${p.name} is available.` };

  return (
    <>
      <section className="pt-10 pb-20 md:pt-12 md:pb-28">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[0.875rem] text-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/products" className="hover:text-ink">
                  Products
                </Link>
              </li>
              <li aria-hidden="true" className="text-faint">/</li>
              <li aria-current="page" className="text-ink">
                {p.name}
              </li>
            </ol>
          </nav>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <div className="flex items-center gap-3 text-[0.875rem]">
                <span className="font-medium text-brand">{p.name}</span>
                <Status status={p.status} />
              </div>
              <h1 className="mt-4 text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.045em] text-balance sm:text-[3.25rem]">
                {p.headline}
              </h1>
              <p className="mt-5 max-w-xl text-[1.125rem] leading-relaxed text-muted text-pretty">{p.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href={whatsappHref(cta.message)} size="lg">
                  {cta.label}
                </Button>
                <Button href="/pricing" variant="secondary" size="lg">
                  Pricing
                </Button>
              </div>
              <p className="mt-4 text-[0.875rem] text-muted">{statusNote[p.status]}</p>
            </div>
            <Showcase>
              <ProductVisual visual={p.visual} />
            </Showcase>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-24">
        <Container>
          <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">What it does</h2>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {p.features.map((f) => (
              <div key={f.title} className="bg-white p-6">
                <dt className="font-medium">{f.title}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{f.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="pb-20 md:pb-24">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Where it fits</h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted">
              {p.name} belongs to <span className="text-ink">{stage.name.toLowerCase()}</span>.{" "}
              It shares units, tenants and balances with the rest of HomeLink, so nothing is typed twice.
            </p>
            <Button href="/products" variant="link" className="mt-4">
              See the whole suite
            </Button>
          </div>
          {forWhom.length > 0 && (
            <div>
              <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Who uses it</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {forWhom.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/solutions/${a.slug}`} className="flex items-center justify-between gap-4 py-3.5 hover:text-brand">
                      <span className="font-medium">{a.name}</span>
                      <span className="text-[0.875rem] text-muted">{a.navLabel}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line py-20 md:py-24">
          <Container>
            <h2 className="text-[1.5rem] font-semibold tracking-[-0.03em]">Works well with</h2>
            <div className="mt-8">
              <ProductGrid items={related} columns={3} />
            </div>
          </Container>
        </section>
      )}

      <CtaBand
        title={p.status === "live" ? `Try ${p.name} free for two months` : `Want ${p.name} sooner?`}
        body={
          p.status === "live"
            ? "Pilot landlords are set up by us, free for the first two months, then pay one flat monthly price."
            : `${p.name} is ${statusLabel[p.status].toLowerCase()}. Tell us how you'd use it and we'll keep you posted.`
        }
        message={cta.message}
        label={p.status === "live" ? "Join the pilot" : "Tell us on WhatsApp"}
      />
    </>
  );
}
