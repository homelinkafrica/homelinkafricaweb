import type { Metadata } from "next";
import { PageHero } from "@/components/blocks";
import { Container } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to HomeLink Africa on WhatsApp or by email.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to us"
        intro="The quickest way to reach us is WhatsApp. Tell us a little about your property and we'll get back to you the same day."
      />
      <section className="pb-24 md:pb-32">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <ContactForm />
          <dl className="space-y-6 divide-y divide-line lg:pt-2">
            <div className="pt-6 first:pt-0">
              <dt className="text-[0.8125rem] text-muted">WhatsApp</dt>
              <dd className="mt-1 text-[1.0625rem] font-medium">
                <a href={whatsappLink} className="hover:text-brand">
                  Chat with us
                </a>
              </dd>
            </div>
            <div className="pt-6 first:pt-0">
              <dt className="text-[0.8125rem] text-muted">Email</dt>
              <dd className="mt-1 text-[1.0625rem] font-medium">
                <a href={`mailto:${site.email}`} className="hover:text-brand">
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="pt-6 first:pt-0">
              <dt className="text-[0.8125rem] text-muted">Based in</dt>
              <dd className="mt-1 text-[1.0625rem] font-medium">{site.city}</dd>
            </div>
          </dl>
        </Container>
      </section>
    </>
  );
}
