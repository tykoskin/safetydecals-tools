"use client";

import { useEffect, useState } from "react";
import { Configurator } from "@/components/Configurator";
import type { Product, StudioOrderPayload } from "@/lib/types";

const FALLBACK: Product = {
  slug: "studio-custom",
  sku: "SD-STUDIO-CUSTOM",
  name: "Custom Studio Decal",
  shortName: "Studio Decal",
  category: "vinyl",
  description: "Your saved studio proof, ready for live material, size, and volume pricing.",
  defaultWidth: 5,
  defaultHeight: 7,
  defaultMaterial: "cast",
  defaultCut: "rounded",
  finishes: ["gloss", "matte"],
  preview: "die-cut",
  tags: ["studio", "custom"],
};

export default function StudioCustomConfigurePage() {
  const [product, setProduct] = useState<Product>(FALLBACK);
  const [artwork, setArtwork] = useState<string | undefined>();
  const [notes, setNotes] = useState<string | undefined>();

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("sd-studio-order-v1");
      if (!raw) return;
      const payload = JSON.parse(raw) as StudioOrderPayload;
      setProduct({
        ...FALLBACK,
        name: payload.name,
        sku: payload.sku,
        defaultWidth: payload.width,
        defaultHeight: payload.height,
        defaultMaterial: payload.material,
      });
      setArtwork(payload.thumbnail);
      setNotes(payload.notes);
    } catch {
      setProduct(FALLBACK);
    }
  }, []);

  return <Configurator product={product} initialArtwork={artwork} initialNotes={notes} />;
}
