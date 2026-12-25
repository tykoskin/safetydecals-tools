"use client";

import { FormEvent, useState } from "react";
import { AnsiDecal } from "@/components/AnsiDecal";
import { PREVIEW_SPECS, type AnsiDecalSpec } from "@/lib/ansi-spec";
import { useCart } from "@/lib/cart-context";
import { useUi } from "@/lib/ui-context";
import { calculatePrice, formatMoney } from "@/lib/pricing";

const SAMPLE_ITEMS: {
  sku: string;
  name: string;
  qty: number;
  width: number;
  height: number;
  material: "cast";
  cut: "rounded" | "square";
  spec?: AnsiDecalSpec;
}[] = [
  {
    sku: "SD-104024",
    name: "Press DANGER pinch point",
    qty: 100,
    width: 7,
    height: 5,
    material: "cast",
    cut: "rounded",
    spec: PREVIEW_SPECS["ansi-danger"],
  },
  {
    sku: "SD-103017",
    name: "Hydraulic WARNING hot surface",
    qty: 250,
    width: 5,
    height: 3.5,
    material: "cast",
    cut: "rounded",
    spec: PREVIEW_SPECS["ansi-warning"],
  },
  {
    sku: "SD-102014",
    name: "Plant CAUTION forklift traffic",
    qty: 80,
    width: 10,
    height: 7,
    material: "cast",
    cut: "rounded",
    spec: PREVIEW_SPECS["ansi-caution"],
  },
  {
    sku: "SD-101014",
    name: "Cell NOTICE hard hat required",
    qty: 60,
    width: 7,
    height: 5,
    material: "cast",
    cut: "rounded",
    spec: PREVIEW_SPECS["ansi-notice"],
  },
];

export function CorporatePortals() {
  const [preview, setPreview] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  const { addItem } = useCart();
  const { openCart, openQuote } = useUi();

  function onRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequested(true);
    setRequestOpen(false);
  }

  return (
    <section className="bg-sd-gray">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-xs font-bold tracking-[0.18em] text-sd-orange uppercase">Private ordering</p>
        <h2 className="mt-1 font-display text-3xl font-semibold">Corporate portals for approved SKUs</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600">
          Give plants, dealers, and fleet shops a locked catalog with 1-click reorder, stored artwork,
          and PO checkout. Preview a sample portal, then request your own.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setPreview((value) => !value)}
            className="rounded-full bg-sd-black px-4 py-2.5 text-sm font-semibold text-white"
          >
            Preview a Sample Corporate Portal
          </button>
          <button
            type="button"
            onClick={() => setRequestOpen(true)}
            className="rounded-full bg-sd-orange px-4 py-2.5 text-sm font-semibold text-white hover:bg-sd-orange-hover"
          >
            Request Your Private Portal
          </button>
        </div>
        {requested ? (
          <p className="mt-3 text-sm text-green-800">
            Portal request noted for this demo. Call 888-219-6301 or email sales@safetydecals.com to
            stand up a live private catalog.
          </p>
        ) : null}
        {preview ? (
          <div className="mt-6 overflow-hidden rounded-2xl border border-sd-border bg-white">
            <div className="flex items-center justify-between bg-sd-slate px-4 py-3 text-white">
              <p className="text-sm font-semibold">Sample portal · Great Lakes OEM</p>
              <span className="text-xs text-sd-orange">Approved buyer</span>
            </div>
            <ul className="divide-y divide-sd-border">
              {SAMPLE_ITEMS.map((item) => {
                const quote = calculatePrice({
                  width: item.width,
                  height: item.height,
                  quantity: item.qty,
                  material: item.material,
                  cut: item.cut,
                });
                return (
                  <li key={item.sku} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      {item.spec ? (
                        <div className="h-16 w-24 shrink-0">
                          <AnsiDecal spec={item.spec} widthIn={item.width} heightIn={item.height} />
                        </div>
                      ) : null}
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.sku} · {item.width}&quot; × {item.height}&quot; · last order {item.qty} pcs ·{" "}
                          {formatMoney(quote.unitPrice)}/pc
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="rounded-full border border-sd-black px-3 py-1.5 text-xs font-semibold"
                      onClick={() => {
                        addItem({
                          productSlug: "portal-sample",
                          name: item.name,
                          sku: item.sku,
                          width: item.width,
                          height: item.height,
                          quantity: item.qty,
                          material: item.material,
                          cut: item.cut,
                        });
                        openCart();
                      }}
                    >
                      1-click reorder
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
        {requestOpen ? (
          <form onSubmit={onRequest} className="mt-6 max-w-lg space-y-2 rounded-2xl border border-sd-border bg-white p-4">
            <p className="text-sm font-semibold">Request a private portal</p>
            <input name="company" required placeholder="Company" className="w-full rounded-lg border px-3 py-2 text-sm" />
            <input name="email" type="email" required placeholder="Work email" className="w-full rounded-lg border px-3 py-2 text-sm" />
            <input name="plants" placeholder="Plants or buyer seats" className="w-full rounded-lg border px-3 py-2 text-sm" />
            <button type="submit" className="rounded-full bg-sd-black px-4 py-2 text-sm font-semibold text-white">
              Submit portal request
            </button>
          </form>
        ) : null}
        <button type="button" onClick={openQuote} className="mt-4 text-sm font-semibold text-sd-orange">
          Need a program quote instead?
        </button>
      </div>
    </section>
  );
}
