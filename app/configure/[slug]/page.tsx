import { notFound } from "next/navigation";
import { Configurator } from "@/components/Configurator";
import { PRODUCTS, productBySlug } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ConfigurePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  return <Configurator product={product} />;
}
