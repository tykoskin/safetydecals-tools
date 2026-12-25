"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DecalPreview } from "@/components/DecalPreview";
import { useCart } from "@/lib/cart-context";
import { useUi } from "@/lib/ui-context";
import {
  CUT_STYLES,
  MATERIALS,
  QTY_TIERS,
  SIZE_PRESETS,
  calculatePrice,
  clampDimension,
  clampQuantity,
  formatMoney,
} from "@/lib/pricing";
import type { CutStyle, MaterialId, Product } from "@/lib/types";

interface ConfiguratorProps {
  product: Product;
  initialArtwork?: string;
  initialNotes?: string;
}

export function Configurator({ product, initialArtwork, initialNotes }: ConfiguratorProps) {
  const { addItem } = useCart();
  const { openCart } = useUi();
  const [material, setMaterial] = useState<MaterialId>(product.defaultMaterial);
  const [cut, setCut] = useState<CutStyle>(product.defaultCut);
  const [width, setWidth] = useState(product.defaultWidth);
  const [height, setHeight] = useState(product.defaultHeight);
  const [quantity, setQuantity] = useState(50);
  const [artwork, setArtwork] = useState<string | undefined>(initialArtwork);
  const [artworkName, setArtworkName] = useState<string | undefined>();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setMaterial(product.defaultMaterial);
    setCut(product.defaultCut);
    setWidth(product.defaultWidth);
    setHeight(product.defaultHeight);
  }, [product]);

  useEffect(() => {
    if (initialArtwork) setArtwork(initialArtwork);
  }, [initialArtwork]);

  const quote = useMemo(
    () => calculatePrice({ width, height, quantity, material, cut }),
    [width, height, quantity, material, cut],
  );

  const sheen =
    material === "reflective"
      ? "reflective"
      : material === "polycarbonate"
        ? "polycarbonate"
        : material === "laminate"
          ? "matte"
          : "gloss";

  function onUpload(file: File | undefined) {
    if (!file) return;
    setArtworkName(file.name);
    if (file.type === "application/pdf") {
      setArtwork(undefined);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setArtwork(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function addToCart() {
    addItem({
      productSlug: product.slug,
      name: product.name,
      sku: product.sku,
      width: clampDimension(width),
      height: clampDimension(height),
      quantity: clampQuantity(quantity),
      material,
      cut,
      thumbnail: artwork,
      notes: initialNotes ?? artworkName,
    });
    setAdded(true);
    openCart();
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-sd-orange uppercase">{product.sku}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold">{product.name}</h1>
        <p className="mt-2 text-sm text-slate-600">{product.description}</p>
        <div className="mt-6 rounded-2xl border border-sd-border bg-sd-gray p-6">
          <DecalPreview
            kind={product.preview}
            artworkUrl={artwork}
            widthIn={width}
            heightIn={height}
            materialSheen={sheen}
            rounded={cut === "rounded" || cut === "die"}
            className="mx-auto max-w-md bg-white shadow-sm"
          />
          <p className="mt-3 text-center text-xs text-slate-500">
            Live preview · {width}&quot; × {height}&quot; · {quote.squareInches} sq in
            {artworkName ? ` · ${artworkName}` : ""}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-sd-border p-5 lg:sticky lg:top-28 lg:self-start">
        <h2 className="font-display text-2xl font-semibold">See live pricing</h2>
        <div className="mt-4 rounded-2xl bg-sd-black p-4 text-white">
          <p className="text-xs tracking-wide text-sd-orange uppercase">Live price · setup included</p>
          <p className="font-display text-3xl">{formatMoney(quote.unitPrice)} / pc</p>
          <p className="text-sm text-slate-300">Total: {formatMoney(quote.total)}</p>
        </div>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">Material / construction</legend>
          <div className="mt-2 space-y-2">
            {MATERIALS.map((item) => (
              <label
                key={item.id}
                className={`flex cursor-pointer gap-3 rounded-xl border p-3 ${
                  material === item.id ? "border-sd-orange bg-orange-50" : "border-sd-border"
                }`}
              >
                <input
                  type="radio"
                  name="material"
                  checked={material === item.id}
                  onChange={() => setMaterial(item.id)}
                />
                <span>
                  <span className="block text-sm font-semibold">{item.name}</span>
                  <span className="block text-xs text-slate-500">{item.detail}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">Size</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SIZE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setWidth(preset.width);
                  setHeight(preset.height);
                }}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                  width === preset.width && height === preset.height
                    ? "bg-sd-black text-white"
                    : "border border-sd-border"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold">
              Custom width (inches)
              <input
                type="number"
                min={0.5}
                max={48}
                step={0.25}
                value={width}
                onChange={(event) => setWidth(clampDimension(Number(event.target.value)))}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-normal"
              />
            </label>
            <label className="text-xs font-semibold">
              Custom height (inches)
              <input
                type="number"
                min={0.5}
                max={48}
                step={0.25}
                value={height}
                onChange={(event) => setHeight(clampDimension(Number(event.target.value)))}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-normal"
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">Cut & corner style</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {CUT_STYLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCut(item.id)}
                className={`rounded-xl border p-3 text-left ${
                  cut === item.id ? "border-sd-orange bg-orange-50" : "border-sd-border"
                }`}
              >
                <span className="block text-sm font-semibold">{item.name}</span>
                <span className="block text-xs text-slate-500">{item.detail}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">Quantity</legend>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border px-3 py-2"
              onClick={() => setQuantity((value) => clampQuantity(value - 1))}
            >
              −
            </button>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(event) => setQuantity(clampQuantity(Number(event.target.value)))}
              className="w-24 rounded-lg border px-3 py-2 text-center"
            />
            <button
              type="button"
              className="rounded-lg border px-3 py-2"
              onClick={() => setQuantity((value) => clampQuantity(value + 1))}
            >
              +
            </button>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {QTY_TIERS.map((tier) => {
              const tierQuote = calculatePrice({ width, height, quantity: tier, material, cut });
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setQuantity(tier)}
                  className={`rounded-xl border p-2 text-center ${
                    quantity === tier ? "border-sd-orange bg-orange-50" : "border-sd-border"
                  }`}
                >
                  <span className="block text-sm font-bold">{tier}</span>
                  <span className="block text-[11px] text-slate-600">{formatMoney(tierQuote.unitPrice)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {quote.nextTier ? (
          <p className="mt-3 rounded-xl bg-sd-caution px-3 py-2 text-sm font-semibold text-sd-black">
            Order {quote.nextTier.quantity} pcs and pay {formatMoney(quote.nextTier.unitPrice)}/pc — save{" "}
            {formatMoney(quote.nextTier.savingsPerPiece)} on every decal!
          </p>
        ) : null}

        <label className="mt-5 block text-sm font-semibold">
          Quick artwork upload (PNG/SVG/JPG/PDF)
          <input
            type="file"
            accept=".png,.svg,.jpg,.jpeg,.pdf,image/png,image/svg+xml,image/jpeg,application/pdf"
            className="mt-2 block w-full text-sm"
            onChange={(event) => onUpload(event.target.files?.[0])}
          />
        </label>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Link
            href="/studio"
            className="sd-focus rounded-full bg-sd-orange px-4 py-3 text-center text-sm font-semibold text-white hover:bg-sd-orange-hover"
          >
            Design it in the studio
          </Link>
          <button
            type="button"
            onClick={addToCart}
            className="sd-focus rounded-full border border-sd-black px-4 py-3 text-sm font-semibold"
          >
            Quick order — Add to Cart
          </button>
        </div>
        {added ? <p className="mt-2 text-sm text-green-700">Added to cart. Volume tiers recalculate in the drawer.</p> : null}
      </div>
    </div>
  );
}
