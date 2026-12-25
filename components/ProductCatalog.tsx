"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DecalPreview } from "@/components/DecalPreview";
import { formatMoney } from "@/lib/pricing";
import { CATEGORY_FILTERS, productFromPrice, searchProducts } from "@/lib/products";
import type { FinishId, ProductCategory } from "@/lib/types";

const FINISH_SWATCH: Record<FinishId, string> = {
  gloss: "#F8FAFC",
  matte: "#D1D5DB",
  laminate: "#E5E7EB",
  reflective: "#FDE68A",
  polycarbonate: "#93C5FD",
};

type SortId = "featured" | "price-asc" | "price-desc" | "name";

export function ProductCatalog({
  initialQuery = "",
  initialCategory = "all",
}: {
  initialQuery?: string;
  initialCategory?: "all" | ProductCategory;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<"all" | ProductCategory>(initialCategory);
  const [sort, setSort] = useState<SortId>("featured");

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const products = useMemo(() => {
    const filtered = searchProducts(query, category);
    const copy = [...filtered];
    switch (sort) {
      case "featured":
        return copy;
      case "price-asc":
        return copy.sort((a, b) => productFromPrice(a) - productFromPrice(b));
      case "price-desc":
        return copy.sort((a, b) => productFromPrice(b) - productFromPrice(a));
      case "name":
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      default: {
        const exhaustive: never = sort;
        return exhaustive;
      }
    }
  }, [query, category, sort]);

  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-sd-orange uppercase">Catalog</p>
          <h2 className="font-display text-3xl font-semibold">Shop by Product</h2>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter products..."
            className="sd-focus rounded-full border border-sd-border px-4 py-2 text-sm"
          />
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortId)}
            className="sd-focus rounded-full border border-sd-border px-4 py-2 text-sm"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setCategory(filter.id)}
            className={`sd-focus rounded-full px-3 py-1.5 text-sm font-semibold ${
              category === filter.id
                ? "bg-sd-black text-white"
                : "border border-sd-border bg-white hover:border-sd-orange"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <article key={product.slug} className="flex flex-col rounded-2xl border border-sd-border bg-white p-4">
            <div className="flex h-52 items-center justify-center overflow-hidden rounded-xl bg-sd-gray">
              <DecalPreview
                kind={product.preview}
                widthIn={product.defaultWidth}
                heightIn={product.defaultHeight}
                materialSheen={product.finishes[0]}
                className="h-full w-full"
              />
            </div>
            <p className="mt-3 text-[11px] font-semibold tracking-wide text-slate-500">{product.sku}</p>
            <h3 className="mt-1 font-display text-lg font-semibold">{product.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-slate-600">{product.description}</p>
            <div className="mt-3 flex items-center gap-1.5">
              {product.finishes.map((finish) => (
                <span
                  key={finish}
                  title={finish}
                  className="h-4 w-4 rounded-full border border-sd-border"
                  style={{ background: FINISH_SWATCH[finish] }}
                />
              ))}
            </div>
            <p className="mt-3 text-sm font-semibold">From {formatMoney(productFromPrice(product))}/pc</p>
            <Link
              href={`/configure/${product.slug}`}
              className="sd-focus mt-4 rounded-full bg-sd-orange px-4 py-2 text-center text-sm font-semibold text-white hover:bg-sd-orange-hover"
            >
              Configure & price
            </Link>
          </article>
        ))}
      </div>
      {products.length === 0 ? (
        <p className="mt-8 text-sm text-slate-600">No products match that search. Try ANSI, fleet, or vinyl.</p>
      ) : null}
    </section>
  );
}
