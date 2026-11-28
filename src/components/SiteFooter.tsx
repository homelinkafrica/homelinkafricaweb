import Link from "next/link";
import { products } from "@/content/products";
import { audiences } from "@/content/audiences";
import { site, whatsappLink } from "@/lib/site";
import { Container, Logo } from "./ui";

export function SiteFooter() {
  const columns = [
    { title: "Products", links: products.map((p) => [`/products/${p.slug}`, p.name]) },
    { title: "Who it's for", links: audiences.map((a) => [`/solutions/${a.slug}`, a.name]) },
    {
      title: "Company",
      links: [
        ["/about", "About"],
        ["/pricing", "Pricing"],
        ["/contact", "Contact"],
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-white text-[0.875rem]">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="max-w-[17rem]">
          <Logo />
          <p className="mt-4 leading-relaxed text-muted">
            Property management software for landlords, property managers and tenants in East Africa.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="font-medium">{c.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-muted hover:text-ink">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-3 border-t border-line py-6 text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {site.name}, {site.city}</p>
        <p className="flex gap-5">
          <a href={`mailto:${site.email}`} className="hover:text-ink">
            {site.email}
          </a>
          <a href={whatsappLink} className="hover:text-ink">
            WhatsApp
          </a>
        </p>
      </Container>
    </footer>
  );
}
