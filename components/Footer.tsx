import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="mt-16 bg-sd-black text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <Logo inverted />
          <p className="mt-4 text-sm text-slate-300">
            Tye&apos;s Incorporated · Custom decals, ANSI safety labels, and fleet graphics printed in
            Ludington, Michigan.
          </p>
        </div>
        <div>
          <p className="font-display text-sm tracking-wide uppercase">Shop</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/shop" className="hover:text-sd-orange">
                All products
              </Link>
            </li>
            <li>
              <Link href="/studio" className="hover:text-sd-orange">
                Design studio
              </Link>
            </li>
            <li>
              <Link href="/portals" className="hover:text-sd-orange">
                Corporate portals
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm tracking-wide uppercase">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>1200 Conrad Industrial Drive</li>
            <li>Ludington, MI 49431</li>
            <li>
              <a href="tel:8882196301" className="hover:text-sd-orange">
                888-219-6301
              </a>
            </li>
            <li>
              <a href="mailto:sales@safetydecals.com" className="hover:text-sd-orange">
                sales@safetydecals.com
              </a>
            </li>
            <li>
              <a href="https://www.safetydecals.com" className="hover:text-sd-orange">
                www.safetydecals.com
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm tracking-wide uppercase">Internal tools</p>
          <p className="mt-3 text-sm text-slate-300">
            Nick&apos;s Shopify Uploader is preserved and available at{" "}
            <a href="/shopify-uploader.html" className="text-sd-orange hover:underline">
              /shopify-uploader.html
            </a>
            . The original file also remains at the repository root as <code>index.html</code>.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} SafetyDecals.com · Tye&apos;s Incorporated · Interactive ordering
        demo — no payment is collected.
      </div>
    </footer>
  );
}
