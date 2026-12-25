"use client";

import { FormEvent, useMemo, useState } from "react";
import { CUT_STYLES, MATERIALS, SIZE_PRESETS, formatMoney, quoteRange } from "@/lib/pricing";
import { PRODUCTS } from "@/lib/products";
import { useUi } from "@/lib/ui-context";
import type { CutStyle, MaterialId } from "@/lib/types";

export function QuoteModal() {
  const { quoteOpen, closeQuote } = useUi();
  const [productSlug, setProductSlug] = useState(PRODUCTS[0].slug);
  const [width, setWidth] = useState(5);
  const [height, setHeight] = useState(7);
  const [quantity, setQuantity] = useState(100);
  const [material, setMaterial] = useState<MaterialId>("cast");
  const [cut, setCut] = useState<CutStyle>("rounded");
  const [summary, setSummary] = useState<string | null>(null);

  const range = useMemo(
    () => quoteRange({ width, height, quantity, material, cut }),
    [width, height, quantity, material, cut],
  );

  if (!quoteOpen) return null;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const product = PRODUCTS.find((item) => item.slug === productSlug);
    const text = [
      "SafetyDecals.com instant quote (demo)",
      `Product: ${product?.name ?? productSlug}`,
      `Size: ${width}" × ${height}"`,
      `Quantity: ${quantity}`,
      `Material: ${MATERIALS.find((item) => item.id === material)?.name}`,
      `Cut: ${CUT_STYLES.find((item) => item.id === cut)?.name}`,
      `Estimated unit: ${formatMoney(range.quote.unitPrice)}`,
      `Estimated total: ${formatMoney(range.quote.total)}`,
      `Range: ${formatMoney(range.low)} – ${formatMoney(range.high)}`,
      `Contact: ${String(data.get("name") || "")} · ${String(data.get("email") || "")}`,
      "Setup included. Free proof before production. No payment collected.",
    ].join("\n");
    setSummary(text);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={closeQuote}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-2xl bg-white p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold">Instant quote</h2>
            <p className="text-sm text-slate-600">Live estimated range. Demo only — no payment collected.</p>
          </div>
          <button type="button" onClick={closeQuote} className="text-sm font-semibold">
            Close
          </button>
        </div>
        <form onSubmit={onSubmit} className="mt-4 space-y-3">
          <label className="block text-sm font-semibold">
            Product
            <select
              value={productSlug}
              onChange={(event) => setProductSlug(event.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
            >
              {PRODUCTS.map((product) => (
                <option key={product.slug} value={product.slug}>
                  {product.name}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-2">
            {SIZE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setWidth(preset.width);
                  setHeight(preset.height);
                }}
                className="rounded-full border px-3 py-1 text-xs font-semibold"
              >
                {preset.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <label className="text-xs font-semibold">
              Width
              <input
                type="number"
                min={0.5}
                step={0.25}
                value={width}
                onChange={(event) => setWidth(Number(event.target.value))}
                className="mt-1 w-full rounded-lg border px-2 py-2 font-normal"
              />
            </label>
            <label className="text-xs font-semibold">
              Height
              <input
                type="number"
                min={0.5}
                step={0.25}
                value={height}
                onChange={(event) => setHeight(Number(event.target.value))}
                className="mt-1 w-full rounded-lg border px-2 py-2 font-normal"
              />
            </label>
            <label className="text-xs font-semibold">
              Qty
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className="mt-1 w-full rounded-lg border px-2 py-2 font-normal"
              />
            </label>
          </div>
          <select
            value={material}
            onChange={(event) => setMaterial(event.target.value as MaterialId)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          >
            {MATERIALS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <select
            value={cut}
            onChange={(event) => setCut(event.target.value as CutStyle)}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          >
            {CUT_STYLES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <div className="rounded-xl bg-sd-black p-4 text-white">
            <p className="text-xs tracking-wide text-sd-orange uppercase">Estimated range</p>
            <p className="font-display text-2xl">
              {formatMoney(range.low)} – {formatMoney(range.high)}
            </p>
            <p className="text-sm text-slate-300">
              {formatMoney(range.quote.unitPrice)} / pc · setup included
            </p>
          </div>
          <input name="name" required placeholder="Name" className="w-full rounded-lg border px-3 py-2 text-sm" />
          <input name="email" type="email" required placeholder="Email" className="w-full rounded-lg border px-3 py-2 text-sm" />
          <button type="submit" className="w-full rounded-full bg-sd-orange py-2.5 text-sm font-semibold text-white">
            Generate quote summary
          </button>
        </form>
        {summary ? (
          <pre className="mt-4 overflow-auto rounded-xl bg-sd-gray p-3 text-xs whitespace-pre-wrap">{summary}</pre>
        ) : null}
      </div>
    </div>
  );
}
