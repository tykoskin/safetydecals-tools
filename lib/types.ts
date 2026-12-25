export type ProductCategory =
  | "ansi"
  | "vinyl"
  | "reflective"
  | "fleet"
  | "ppe"
  | "kits";

export type MaterialId = "cast" | "reflective" | "polycarbonate" | "laminate";

export type CutStyle = "die" | "kiss" | "square" | "rounded";

export type FinishId = "gloss" | "matte" | "laminate" | "reflective" | "polycarbonate";

export type AnsiSignal = "DANGER" | "WARNING" | "CAUTION" | "NOTICE" | "SAFETY INSTRUCTIONS";

export type PictogramId =
  | "pinch"
  | "voltage"
  | "machinery"
  | "hardhat"
  | "hot"
  | "forklift"
  | "lockout";

export type StudioMode = "ansi" | "custom";

export type PreviewKind =
  | "ansi-danger"
  | "ansi-warning"
  | "ansi-caution"
  | "ansi-notice"
  | "die-cut"
  | "reflective"
  | "fleet"
  | "hardhat"
  | "kit"
  | "loto";

export interface Product {
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  description: string;
  defaultWidth: number;
  defaultHeight: number;
  defaultMaterial: MaterialId;
  defaultCut: CutStyle;
  finishes: FinishId[];
  preview: PreviewKind;
  ansiSignal?: AnsiSignal;
  tags: string[];
}

export interface PriceInput {
  width: number;
  height: number;
  quantity: number;
  material: MaterialId;
  cut: CutStyle;
}

export interface PriceQuote {
  unitPrice: number;
  total: number;
  setupIncluded: true;
  squareInches: number;
  nextTier: { quantity: number; unitPrice: number; savingsPerPiece: number } | null;
}

export interface CartItem {
  id: string;
  productSlug: string;
  name: string;
  sku: string;
  width: number;
  height: number;
  quantity: number;
  material: MaterialId;
  cut: CutStyle;
  unitPrice: number;
  thumbnail?: string;
  notes?: string;
}

export interface SavedDesign {
  id: string;
  savedAt: string;
  mode: StudioMode;
  signal: AnsiSignal;
  headline: string;
  body: string;
  pictogram?: PictogramId;
  consequence?: string;
  avoidance?: string;
  partNumber?: string;
  width: number;
  height: number;
  material: MaterialId;
  cornerRadius: number;
  showBorder: boolean;
  showWatermark: boolean;
  logoScale: number;
  logoX: number;
  logoY: number;
  logoDataUrl?: string;
  proofDataUrl: string;
}

export interface StudioOrderPayload {
  name: string;
  sku: string;
  width: number;
  height: number;
  material: MaterialId;
  thumbnail: string;
  notes: string;
}
