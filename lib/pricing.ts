import type { CutStyle, MaterialId, PriceInput, PriceQuote } from "@/lib/types";

export const MATERIALS: {
  id: MaterialId;
  name: string;
  detail: string;
  multiplier: number;
}[] = [
  {
    id: "cast",
    name: "3M Cast Vinyl 7-Yr Outdoor",
    detail: "Premium cast film for equipment, OEM, and outdoor branding.",
    multiplier: 1,
  },
  {
    id: "reflective",
    name: "3M Reflective Sheeting +35%",
    detail: "Night visibility for fleet, DOT, and heavy equipment.",
    multiplier: 1.35,
  },
  {
    id: "polycarbonate",
    name: "Heavy-Duty Polycarbonate +55%",
    detail: "Rigid, impact-resistant labels for harsh industrial duty.",
    multiplier: 1.55,
  },
  {
    id: "laminate",
    name: "UV Matte Overlaminate +15%",
    detail: "Cast vinyl plus UV laminate for glare control and abrasion resistance.",
    multiplier: 1.15,
  },
];

export const SIZE_PRESETS = [
  { label: '5"×3.5"', width: 5, height: 3.5 },
  { label: '7"×5"', width: 7, height: 5 },
  { label: '10"×7"', width: 10, height: 7 },
  { label: '14"×10"', width: 14, height: 10 },
] as const;

export const QTY_TIERS = [10, 25, 50, 100, 250, 500] as const;

export const CUT_STYLES: { id: CutStyle; name: string; detail: string }[] = [
  { id: "die", name: "Die-Cut to Shape", detail: "Cut through liner to the contour of the artwork." },
  { id: "kiss", name: "Kiss-Cut Sheets", detail: "Cut the face stock only; easy peel from the sheet." },
  { id: "square", name: "Square Corners", detail: "Straight rectangle with square corners." },
  { id: "rounded", name: "Rounded Corners", detail: "Rectangle with a 1/8\" radius for a finished look." },
];

const VOLUME_POINTS: [number, number][] = [
  [1, 1.18],
  [10, 1],
  [25, 0.88],
  [50, 0.76],
  [100, 0.64],
  [250, 0.52],
  [500, 0.42],
  [1000, 0.36],
];

export function materialById(id: MaterialId) {
  const found = MATERIALS.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown material: ${id}`);
  }
  return found;
}

export function cutById(id: CutStyle) {
  const found = CUT_STYLES.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown cut style: ${id}`);
  }
  return found;
}

function volumeFactor(quantity: number): number {
  const qty = Math.max(1, quantity);
  if (qty <= VOLUME_POINTS[0][0]) return VOLUME_POINTS[0][1];
  for (let i = 1; i < VOLUME_POINTS.length; i += 1) {
    const [q1, f1] = VOLUME_POINTS[i];
    const [q0, f0] = VOLUME_POINTS[i - 1];
    if (qty <= q1) {
      const t = (qty - q0) / (q1 - q0);
      return f0 + (f1 - f0) * t;
    }
  }
  return VOLUME_POINTS[VOLUME_POINTS.length - 1][1];
}

function cutFactor(cut: CutStyle): number {
  switch (cut) {
    case "die":
      return 1.08;
    case "kiss":
      return 1.04;
    case "square":
      return 1;
    case "rounded":
      return 1.02;
    default: {
      const exhaustive: never = cut;
      return exhaustive;
    }
  }
}

export function clampDimension(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(48, Math.max(0.5, Math.round(value * 100) / 100));
}

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return 10;
  return Math.min(10000, Math.max(1, Math.round(value)));
}

export function calculatePrice(input: PriceInput): PriceQuote {
  const width = clampDimension(input.width);
  const height = clampDimension(input.height);
  const quantity = clampQuantity(input.quantity);
  const squareInches = width * height;
  const material = materialById(input.material);
  const base = 1.65 + squareInches * 0.092;
  const unitPrice = Math.max(
    0.39,
    base * material.multiplier * volumeFactor(quantity) * cutFactor(input.cut),
  );
  const roundedUnit = Math.round(unitPrice * 100) / 100;
  const total = Math.round(roundedUnit * quantity * 100) / 100;

  const nextTierQty = QTY_TIERS.find((tier) => tier > quantity) ?? null;
  let nextTier: PriceQuote["nextTier"] = null;
  if (nextTierQty) {
    const nextUnit = calculatePrice({ ...input, quantity: nextTierQty }).unitPrice;
    nextTier = {
      quantity: nextTierQty,
      unitPrice: nextUnit,
      savingsPerPiece: Math.max(0, Math.round((roundedUnit - nextUnit) * 100) / 100),
    };
  }

  return {
    unitPrice: roundedUnit,
    total,
    setupIncluded: true,
    squareInches: Math.round(squareInches * 100) / 100,
    nextTier,
  };
}

export function formatMoney(value: number): string {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function fromPrice(width: number, height: number, material: MaterialId, cut: CutStyle): number {
  return calculatePrice({ width, height, quantity: 500, material, cut }).unitPrice;
}

export function quoteRange(input: PriceInput): { low: number; high: number; quote: PriceQuote } {
  const quote = calculatePrice(input);
  return {
    low: Math.round(quote.total * 0.92 * 100) / 100,
    high: Math.round(quote.total * 1.12 * 100) / 100,
    quote,
  };
}
