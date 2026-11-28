import type { Metadata } from "next";
import { CtaBand, PageHero, SuiteTable } from "@/components/blocks";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The HomeLink suite: rent and tenants, utility billing, mobile money collection, maintenance, listings, leases, owner reports and the HomeLink Assistant.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Everything a rental needs, in one suite"
        intro="HomeLink follows a rental from the day a unit falls vacant to the statement at the end of the month. Start with what's available today and add the rest as it launches."
      />
      <section className="pb-24 md:pb-32">
        <Container>
          <SuiteTable />
        </Container>
      </section>
      <CtaBand
        title="Need something that isn't listed?"
        body="We build HomeLink with the landlords who use it. Tell us what takes up your time each month."
        message="Hi HomeLink, I have an idea for a feature."
        label="Suggest a feature"
      />
    </>
  );
}
