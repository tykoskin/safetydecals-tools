import { CorporatePortals } from "@/components/CorporatePortals";
import { Hero } from "@/components/Hero";
import { ProductCatalog } from "@/components/ProductCatalog";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductCatalog />
      <section className="mx-auto max-w-7xl px-4 pb-4">
        <div className="grid gap-4 rounded-2xl bg-sd-black p-6 text-white md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-sd-orange uppercase">Design studio</p>
            <h2 className="mt-2 font-display text-3xl font-semibold">ANSI headers, logos, and live proofs</h2>
            <p className="mt-2 text-sm text-slate-300">
              Build DANGER, WARNING, CAUTION, or NOTICE labels, or a custom fleet mark. Download a PNG
              proof and carry it into live pricing.
            </p>
          </div>
          <div className="flex items-center md:justify-end">
            <Link
              href="/studio"
              className="rounded-full bg-sd-orange px-5 py-3 text-sm font-semibold text-white hover:bg-sd-orange-hover"
            >
              Open the design studio
            </Link>
          </div>
        </div>
      </section>
      <CorporatePortals />
    </>
  );
}
