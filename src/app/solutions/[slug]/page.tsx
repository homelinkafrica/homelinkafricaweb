import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { audiences, getAudience } from "@/content/audiences";
import { getProduct } from "@/content/products";
import { CtaBand, PageHero, ProductGrid } from "@/components/blocks";
import { Button, Container, SectionHeading } from "@/components/ui";
import { whatsappHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getAudience(slug);
  if (!a) return {};
  return { title: a.navLabel, description: a.intro };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const a = getAudience(slug);
  if (!a) notFound();

  const rank = { live: 0, building: 1, planned: 2 };
  const list = a.products
    .map((s) => getProduct(s))
    .filter((p) => p !== undefined)
    .sort((x, y) => rank[x.status] - rank[y.status]);
  const isTenant = a.slug === "tenants";

  return (
    <>
      <PageHero title={a.headline} intro={a.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={whatsappHref(a.cta.message)} size="lg">
            {a.cta.label}
          </Button>
          {!isTenant && (
            <Button href="/pricing" variant="secondary" size="lg">
              Pricing
            </Button>
          )}
        </div>
      </PageHero>

      <section className="border-t border-line py-20 md:py-24">
        <Container>
          <SectionHeading title="What changes" />
          <div className="mt-10 overflow-hidden rounded-xl ring-1 ring-line">
            <table className="w-full border-collapse text-left">
              <thead className="max-md:hidden">
                <tr className="bg-[#fafbfa] text-[0.8125rem] text-muted">
                  <th scope="col" className="w-1/2 px-6 py-3 font-normal">Today</th>
                  <th scope="col" className="px-6 py-3 font-normal">With HomeLink</th>
                </tr>
              </thead>
              <tbody>
                {a.pains.map((p) => (
                  <tr key={p.before} className="grid border-t border-line px-6 py-4 first:border-t-0 md:table-row md:p-0 md:first:border-t">
                    <td className="text-muted md:px-6 md:py-4">
                      <span className="sr-only">Today: </span>
                      {p.before}
                    </td>
                    <td className="mt-1 font-medium md:mt-0 md:border-l md:border-line md:px-6 md:py-4">
                      <span className="sr-only">With HomeLink: </span>
                      {p.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="pb-24 md:pb-32">
        <Container>
          <SectionHeading
            title={isTenant ? "What you'll notice" : "The products you'll use"}
            intro={isTenant ? "The parts of HomeLink that reach you as a tenant." : "Start with what's available today and add the rest as it launches."}
          />
          <div className="mt-10">
            <ProductGrid items={list} columns={list.length === 4 ? 4 : 3} />
          </div>
        </Container>
      </section>

      <CtaBand
        title={isTenant ? "Want this where you live?" : "Ready when you are"}
        body={
          isTenant
            ? "Send us your landlord's details, or share this page with them. We'll do the rest."
            : "We set up your buildings for you and stay with you through the first months."
        }
        message={a.cta.message}
        label={a.cta.label}
      />
    </>
  );
}
