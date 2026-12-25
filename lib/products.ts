import { fromPrice } from "@/lib/pricing";
import type { Product, ProductCategory } from "@/lib/types";

export const CATEGORY_FILTERS: { id: "all" | ProductCategory; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "ansi", label: "ANSI / OSHA Safety" },
  { id: "vinyl", label: "Custom Die-Cut Vinyl" },
  { id: "reflective", label: "Reflective & Heavy Equipment" },
  { id: "fleet", label: "Fleet & Vehicle" },
  { id: "ppe", label: "Hard Hat & PPE" },
  { id: "kits", label: "Equipment Kits" },
];

export const PRODUCTS: Product[] = [
  {
    slug: "ansi-danger-pinch-point",
    sku: "SD-ANSI-DNG-357",
    name: "ANSI Danger Pinch Point Decal",
    shortName: "Danger Pinch Point",
    category: "ansi",
    description:
      "ANSI Z535 DANGER header with safety alert triangle. Built for presses, conveyors, and rotating equipment.",
    defaultWidth: 5,
    defaultHeight: 7,
    defaultMaterial: "cast",
    defaultCut: "rounded",
    finishes: ["gloss", "matte", "polycarbonate"],
    preview: "ansi-danger",
    ansiSignal: "DANGER",
    tags: ["ansi", "danger", "osha", "pinch", "safety"],
  },
  {
    slug: "ansi-warning-hot-surface",
    sku: "SD-ANSI-WRN-3510",
    name: "ANSI Warning Hot Surface Label",
    shortName: "Warning Hot Surface",
    category: "ansi",
    description:
      "Orange WARNING header for burn hazards on engines, ovens, hydraulics, and process equipment.",
    defaultWidth: 3,
    defaultHeight: 5,
    defaultMaterial: "cast",
    defaultCut: "rounded",
    finishes: ["gloss", "matte", "laminate"],
    preview: "ansi-warning",
    ansiSignal: "WARNING",
    tags: ["ansi", "warning", "hot", "osha"],
  },
  {
    slug: "ansi-caution-forklift",
    sku: "SD-ANSI-CTN-710",
    name: "ANSI Caution Forklift Traffic Decal",
    shortName: "Caution Forklift",
    category: "ansi",
    description:
      "Yellow CAUTION header for warehouse aisles, dock doors, and mixed pedestrian / forklift zones.",
    defaultWidth: 7,
    defaultHeight: 10,
    defaultMaterial: "laminate",
    defaultCut: "square",
    finishes: ["gloss", "matte", "reflective"],
    preview: "ansi-caution",
    ansiSignal: "CAUTION",
    tags: ["ansi", "caution", "forklift", "warehouse"],
  },
  {
    slug: "ansi-notice-ppe-required",
    sku: "SD-ANSI-NTC-57",
    name: "ANSI Notice PPE Required Label",
    shortName: "Notice PPE Required",
    category: "ansi",
    description:
      "Blue NOTICE header for eye, hearing, and glove requirements at cell entrances and tool cribs.",
    defaultWidth: 5,
    defaultHeight: 7,
    defaultMaterial: "cast",
    defaultCut: "rounded",
    finishes: ["gloss", "matte"],
    preview: "ansi-notice",
    ansiSignal: "NOTICE",
    tags: ["ansi", "notice", "ppe", "osha"],
  },
  {
    slug: "custom-die-cut-logo",
    sku: "SD-VINYL-DIE-CUSTOM",
    name: "Custom Die-Cut Vinyl Logo Decal",
    shortName: "Die-Cut Logo Decal",
    category: "vinyl",
    description:
      "Upload artwork or design in the studio. 3M cast vinyl, contour cut, indoor/outdoor rated.",
    defaultWidth: 5,
    defaultHeight: 5,
    defaultMaterial: "cast",
    defaultCut: "die",
    finishes: ["gloss", "matte", "laminate"],
    preview: "die-cut",
    tags: ["custom", "logo", "die-cut", "vinyl", "brand"],
  },
  {
    slug: "reflective-equipment-decal",
    sku: "SD-REF-EQ-710",
    name: "Reflective Heavy Equipment Decal",
    shortName: "Reflective Equipment",
    category: "reflective",
    description:
      "3M reflective sheeting for excavators, loaders, and night-shift yard equipment.",
    defaultWidth: 7,
    defaultHeight: 10,
    defaultMaterial: "reflective",
    defaultCut: "rounded",
    finishes: ["reflective"],
    preview: "reflective",
    tags: ["reflective", "equipment", "heavy", "dot"],
  },
  {
    slug: "fleet-door-graphics",
    sku: "SD-FLT-DOOR-1014",
    name: "Fleet Door & Vehicle Graphic",
    shortName: "Fleet Door Graphic",
    category: "fleet",
    description:
      "USDOT-ready door graphics and unit numbers. Cast vinyl or reflective options for tractors and service trucks.",
    defaultWidth: 10,
    defaultHeight: 14,
    defaultMaterial: "cast",
    defaultCut: "square",
    finishes: ["gloss", "reflective", "laminate"],
    preview: "fleet",
    tags: ["fleet", "vehicle", "usdot", "truck"],
  },
  {
    slug: "hard-hat-sticker-pack",
    sku: "SD-PPE-HAT-PACK",
    name: "Hard Hat & PPE Sticker Pack",
    shortName: "Hard Hat Pack",
    category: "ppe",
    description:
      "Assorted 1.5\"–2.5\" hard-hat decals: company logo, ANSI icons, and inspection reminders.",
    defaultWidth: 2,
    defaultHeight: 2,
    defaultMaterial: "cast",
    defaultCut: "die",
    finishes: ["gloss", "matte"],
    preview: "hardhat",
    tags: ["hard hat", "ppe", "sticker", "inspection"],
  },
  {
    slug: "equipment-safety-kit",
    sku: "SD-KIT-EQ-12",
    name: "12-Piece Equipment Safety Kit",
    shortName: "Equipment Safety Kit",
    category: "kits",
    description:
      "Matched DANGER, WARNING, CAUTION, and NOTICE labels sized for a single machine or production cell.",
    defaultWidth: 5,
    defaultHeight: 7,
    defaultMaterial: "laminate",
    defaultCut: "rounded",
    finishes: ["gloss", "matte", "polycarbonate"],
    preview: "kit",
    tags: ["kit", "equipment", "ansi", "oem"],
  },
  {
    slug: "loto-lockout-labels",
    sku: "SD-LOTO-35",
    name: "Lockout / Tagout Isolation Labels",
    shortName: "LOTO Labels",
    category: "ansi",
    description:
      "Durable LOTO identification labels for disconnects, valves, and energy isolation points.",
    defaultWidth: 3,
    defaultHeight: 5,
    defaultMaterial: "polycarbonate",
    defaultCut: "rounded",
    finishes: ["polycarbonate", "laminate"],
    preview: "loto",
    ansiSignal: "DANGER",
    tags: ["loto", "lockout", "osha", "danger"],
  },
];

export function productBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function productFromPrice(product: Product): number {
  return fromPrice(
    product.defaultWidth,
    product.defaultHeight,
    product.defaultMaterial,
    product.defaultCut,
  );
}

export function searchProducts(query: string, category: "all" | ProductCategory = "all"): Product[] {
  const needle = query.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const inCategory = category === "all" || product.category === category;
    if (!inCategory) return false;
    if (!needle) return true;
    const haystack = [product.name, product.sku, product.description, ...product.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

export const MEGA_MENU = [
  {
    title: "ANSI / OSHA",
    links: [
      { href: "/shop?category=ansi", label: "Danger labels" },
      { href: "/shop?category=ansi", label: "Warning labels" },
      { href: "/shop?category=ansi", label: "Caution & Notice" },
      { href: "/configure/loto-lockout-labels", label: "LOTO isolation" },
    ],
  },
  {
    title: "Custom & Brand",
    links: [
      { href: "/configure/custom-die-cut-logo", label: "Die-cut vinyl" },
      { href: "/studio", label: "Design studio" },
      { href: "/shop?category=ppe", label: "Hard hat packs" },
      { href: "/shop?category=vinyl", label: "Logo decals" },
    ],
  },
  {
    title: "Fleet & Equipment",
    links: [
      { href: "/shop?category=fleet", label: "Door graphics" },
      { href: "/shop?category=reflective", label: "Reflective sheeting" },
      { href: "/shop?category=kits", label: "Equipment kits" },
      { href: "/portals", label: "Corporate portals" },
    ],
  },
] as const;
