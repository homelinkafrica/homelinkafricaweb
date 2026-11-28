"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { products } from "@/content/products";
import { audiences } from "@/content/audiences";
import { whatsappLink } from "@/lib/site";
import { Logo, Status } from "./ui";

type MenuId = "products" | "solutions" | null;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 12 12" className={`h-3 w-3 text-faint transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">
      <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const panel =
  "absolute top-full mt-2 rounded-xl bg-white p-2 shadow-[0_0_0_1px_rgba(14,21,18,0.08),0_16px_40px_-12px_rgba(14,21,18,0.2)]";

export function SiteHeader() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Close menus when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const toggle = (id: MenuId) => setMenu((m) => (m === id ? null : id));
  const item = (active: boolean) =>
    `flex items-center gap-1 rounded-md px-3 py-1.5 transition-colors hover:text-ink ${active ? "text-ink" : "text-ink-2/80"}`;

  return (
    <header className="sticky top-0 z-40">
      {/* The blur sits on its own layer so the fixed mobile menu is positioned against the viewport. */}
      <div className="absolute inset-0 -z-10 border-b border-line bg-white/85 backdrop-blur-md" aria-hidden="true" />
      <div ref={navRef} className="mx-auto flex h-15 max-w-[72rem] items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="HomeLink Africa home" className="flex-none">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center text-[0.875rem]">
              <li className="relative">
                <button
                  type="button"
                  aria-expanded={menu === "products"}
                  aria-controls="menu-products"
                  onClick={() => toggle("products")}
                  className={item(menu === "products" || pathname.startsWith("/products"))}
                >
                  Products <Chevron open={menu === "products"} />
                </button>
                {menu === "products" && (
                  <div id="menu-products" className={`${panel} -left-2 w-[40rem]`}>
                    <ul className="grid grid-cols-2">
                      {products.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}`} className="block rounded-lg px-3 py-2.5 hover:bg-surface">
                            <span className="flex items-center justify-between gap-3">
                              <span className="font-medium text-ink">{p.name}</span>
                              {p.status !== "planned" && <Status status={p.status} className="!text-[0.75rem]" />}
                            </span>
                            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{p.short}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-1 border-t border-line px-3 pt-2.5 pb-1.5">
                      <Link href="/products" className="text-[0.8125rem] font-medium text-brand hover:underline hover:underline-offset-4">
                        See the whole suite
                      </Link>
                    </div>
                  </div>
                )}
              </li>
              <li className="relative">
                <button
                  type="button"
                  aria-expanded={menu === "solutions"}
                  aria-controls="menu-solutions"
                  onClick={() => toggle("solutions")}
                  className={item(menu === "solutions" || pathname.startsWith("/solutions"))}
                >
                  Who it&apos;s for <Chevron open={menu === "solutions"} />
                </button>
                {menu === "solutions" && (
                  <div id="menu-solutions" className={`${panel} -left-2 w-[20rem]`}>
                    <ul>
                      {audiences.map((a) => (
                        <li key={a.slug}>
                          <Link href={`/solutions/${a.slug}`} className="block rounded-lg px-3 py-2.5 hover:bg-surface">
                            <span className="block font-medium text-ink">{a.name}</span>
                            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">{a.headline}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
              <li>
                <Link href="/pricing" className={item(pathname === "/pricing")}>
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className={item(pathname === "/about")}>
                  About
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2 text-[0.875rem]">
          <Link href="/contact" className="hidden rounded-md px-3 py-1.5 text-ink-2/80 hover:text-ink sm:block">
            Contact
          </Link>
          <a
            href={whatsappLink}
            className="hidden h-8 items-center rounded-lg bg-ink px-3 font-medium text-white hover:bg-ink-2 sm:inline-flex"
          >
            Join the pilot
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg text-ink ring-1 ring-line lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg viewBox="0 0 20 20" className="h-4.5 w-4.5" aria-hidden="true">
              {mobileOpen ? (
                <path d="m5.5 5.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3.5 7h13M3.5 13h13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 top-15 bottom-0 overflow-y-auto bg-white px-5 pt-2 pb-10 lg:hidden">
          <p className="pt-4 pb-1 text-[0.8125rem] text-muted">Products</p>
          <ul className="divide-y divide-line">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="flex items-center justify-between gap-3 py-3">
                  <span className="font-medium">{p.name}</span>
                  {p.status !== "planned" && <Status status={p.status} />}
                </Link>
              </li>
            ))}
          </ul>
          <p className="pt-6 pb-1 text-[0.8125rem] text-muted">Who it&apos;s for</p>
          <ul className="divide-y divide-line">
            {audiences.map((a) => (
              <li key={a.slug}>
                <Link href={`/solutions/${a.slug}`} className="block py-3 font-medium">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="pt-6 pb-1 text-[0.8125rem] text-muted">Company</p>
          <ul className="divide-y divide-line">
            {[
              ["/products", "All products"],
              ["/pricing", "Pricing"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="block py-3 font-medium">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={whatsappLink} className="mt-8 flex h-11 items-center justify-center rounded-lg bg-ink font-medium text-white">
            Join the pilot
          </a>
        </div>
      )}
    </header>
  );
}
