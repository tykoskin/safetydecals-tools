import { ProductCatalog } from "@/components/ProductCatalog";
import type { ProductCategory } from "@/lib/types";

const CATEGORIES: ProductCategory[] = ["ansi", "vinyl", "reflective", "fleet", "ppe", "kits"];

function parseCategory(value: string | undefined): "all" | ProductCategory {
  if (value && CATEGORIES.includes(value as ProductCategory)) {
    return value as ProductCategory;
  }
  return "all";
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  return (
    <ProductCatalog initialQuery={params.q ?? ""} initialCategory={parseCategory(params.category)} />
  );
}
