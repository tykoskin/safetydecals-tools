"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart-context";
import { MEGA_MENU, searchProducts } from "@/lib/products";
import { useUi } from "@/lib/ui-context";

const NAV: { href: string; label: string; mega?: boolean }[] = [
  { href: "/shop", label: "Shop Products", mega: true },
  { href: "/configure/custom-die-cut-logo", label: "Custom Decals" },
  { href: "/shop?category=ansi", label: "ANSI / OSHA Labels" },
  { href: "/shop?category=fleet", label: "Fleet & Equipment" },
  { href: "/studio", label: "Design Studio" },
  { href: "/portals", label: "Corporate Portals" },
];

export function Header() {
  const router = useRouter();
  const { itemCount } = useCart();
  const { openCart, openQuote } = useUi();
  const [query, setQuery] = useState("");
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const results = useMemo(() => (query.trim() ? searchProducts(query).slice(0, 6) : []), [query]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const next = query.trim();
    router.push(next ? `/shop?q=${encodeURIComponent(next)}` : "/shop");
    setQuery("");
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-sd-black text-[11px] text-white sm:text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 sm:justify-between">
          <p className="font-medium tracking-wide">Printed in the USA · Ludington, MI</p>
          <div className="hidden items-center gap-4 md:flex">
            <span>Free Proof Before Production</span>
            <span>ANSI Z535 Compliant</span>
            <span>Rush Production Available</span>
          </div>
          <a href="tel:8882196301" className="font-semibold text-sd-orange hover:text-white">
            888-219-6301
          </a>
        </div>
      </div>

      <div className="border-b border-sd-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <Link href="/" className="sd-focus min-w-0 shrink" aria-label="SafetyDecals.com home">
            <Logo compact />
          </Link>

          <form onSubmit={onSearch} className="relative hidden min-w-0 flex-1 lg:block">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search decals, ANSI labels, reflective vinyl..."
              className="sd-focus w-full rounded-full border border-sd-border bg-sd-gray px-4 py-2.5 text-sm"
              aria-label="Search products"
            />
            {results.length > 0 ? (
              <ul className="absolute top-full z-50 mt-1 w-full overflow-hidden rounded-xl border border-sd-border bg-white shadow-lg">
                {results.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/configure/${product.slug}`}
                      className="block px-4 py-2 text-sm hover:bg-sd-gray"
                      onClick={() => setQuery("")}
                    >
                      <span className="font-semibold">{product.name}</span>
                      <span className="ml-2 text-xs text-slate-500">{product.sku}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </form>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/studio"
              className="sd-focus hidden rounded-full border border-sd-black px-3 py-2 text-sm font-semibold sm:inline-flex"
            >
              Start Designing
            </Link>
            <button
              type="button"
              onClick={openQuote}
              className="sd-focus rounded-full bg-sd-orange px-2.5 py-2 text-xs font-semibold text-white hover:bg-sd-orange-hover sm:px-3 sm:text-sm"
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Get a Quote</span>
            </button>
            <button
              type="button"
              onClick={openCart}
              className="sd-focus relative rounded-full border border-sd-border px-2.5 py-2 text-xs font-semibold sm:px-3 sm:text-sm"
              aria-label={`Cart, ${itemCount} items`}
            >
              Cart
              <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-sd-black px-1.5 text-[11px] text-white">
                {itemCount}
              </span>
            </button>
            <button
              type="button"
              className="sd-focus rounded-md border border-sd-border px-2 py-2 text-xs font-semibold lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-label="Open menu"
            >
              Menu
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-sd-border lg:block">
          <div className="mx-auto flex max-w-7xl items-center gap-1 px-4">
            {NAV.map((item) =>
              item.mega ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    className="sd-focus px-3 py-3 text-sm font-semibold hover:text-sd-orange"
                    onClick={() => setMegaOpen((open) => !open)}
                    aria-expanded={megaOpen}
                  >
                    {item.label}
                  </button>
                  {megaOpen ? (
                    <div className="absolute left-0 top-full z-50 w-[720px] rounded-b-2xl border border-sd-border bg-white p-5 shadow-xl">
                      <div className="grid grid-cols-4 gap-4">
                        {MEGA_MENU.map((column) => (
                          <div key={column.title}>
                            <p className="mb-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                              {column.title}
                            </p>
                            <ul className="space-y-1.5">
                              {column.links.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    href={link.href}
                                    className="text-sm hover:text-sd-orange"
                                    onClick={() => setMegaOpen(false)}
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <Link
                          href="/portals"
                          className="rounded-xl bg-sd-black p-4 text-white"
                          onClick={() => setMegaOpen(false)}
                        >
                          <p className="text-xs font-bold tracking-wide text-sd-orange uppercase">
                            Upload your artwork
                          </p>
                          <p className="mt-2 text-sm font-semibold">Private corporate portals</p>
                          <p className="mt-2 text-xs text-slate-300">
                            1-click reorder for approved SKUs, proofs, and plant-specific kits.
                          </p>
                        </Link>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="sd-focus px-3 py-3 text-sm font-semibold hover:text-sd-orange"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </nav>
      </div>

      {mobileOpen ? (
        <div className="border-b border-sd-border bg-white px-4 py-4 lg:hidden">
          <form onSubmit={onSearch} className="mb-3">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search decals, ANSI labels, reflective vinyl..."
              className="sd-focus w-full rounded-full border border-sd-border bg-sd-gray px-4 py-2.5 text-sm"
            />
          </form>
          <div className="flex flex-col gap-2">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg px-2 py-2 text-sm font-semibold hover:bg-sd-gray"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/studio"
              className="rounded-lg bg-sd-black px-3 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              Start Designing
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
