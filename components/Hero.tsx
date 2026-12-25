import Link from "next/link";
import { DecalPreview } from "@/components/DecalPreview";

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 lg:grid-cols-2 lg:py-10">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sd-border bg-sd-gray px-3 py-1 text-xs font-semibold">
            <span className="text-sd-orange">★★★★★</span>
            Trusted by OEMs, Fleets & Industrial Teams Nationwide
          </div>
          <h1 className="mt-4 font-display text-4xl leading-tight font-semibold tracking-tight text-sd-black sm:text-5xl">
            Custom decals & safety labels{" "}
            <span className="text-sd-orange">without the back and forth.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-600">
            Configure ANSI Z535 labels, reflective equipment marks, and branded vinyl with live
            square-inch pricing. Free proof before production, printed in Ludington, MI.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/studio"
              className="sd-focus rounded-full bg-sd-orange px-5 py-3 text-sm font-semibold text-white hover:bg-sd-orange-hover"
            >
              Start Designing
            </Link>
            <Link
              href="/shop"
              className="sd-focus rounded-full border border-sd-black px-5 py-3 text-sm font-semibold"
            >
              Get a Free Quote
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            <a href="tel:8882196301" className="font-semibold text-sd-black">
              888-219-6301
            </a>{" "}
            · Mon–Fri, 8am–5pm ET
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <DecalPreview kind="ansi-danger" className="shadow-sm" widthIn={7} heightIn={5} />
          <DecalPreview kind="ansi-warning" className="shadow-sm" widthIn={5} heightIn={3.5} />
          <DecalPreview kind="reflective" className="shadow-sm" widthIn={10} heightIn={7} />
          <DecalPreview kind="hardhat" className="shadow-sm" widthIn={7} heightIn={5} />
        </div>
      </div>
      <div className="border-y border-sd-border bg-sd-gray">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 text-center sm:grid-cols-4">
          {[
            ["25+ Years", "Industrial print experience"],
            ["5–7 Days", "Standard production"],
            ["USA Made", "Ludington, Michigan"],
            ["ANSI Z535", "Safety label layouts"],
          ].map(([stat, label]) => (
            <div key={stat}>
              <p className="font-display text-2xl font-semibold">{stat}</p>
              <p className="text-xs text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
