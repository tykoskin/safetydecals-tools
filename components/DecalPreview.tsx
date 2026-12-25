import type { ReactNode } from "react";
import { AnsiDecal } from "@/components/AnsiDecal";
import { PREVIEW_SPECS } from "@/lib/ansi-spec";
import type { PreviewKind } from "@/lib/types";

interface DecalPreviewProps {
  kind: PreviewKind;
  className?: string;
  artworkUrl?: string;
  widthIn?: number;
  heightIn?: number;
  materialSheen?: "gloss" | "matte" | "laminate" | "reflective" | "polycarbonate";
  rounded?: boolean;
}

function ansiSize(kind: PreviewKind, widthIn?: number, heightIn?: number) {
  if (widthIn && heightIn) return { widthIn, heightIn };
  switch (kind) {
    case "ansi-danger":
    case "ansi-notice":
    case "loto":
    case "hardhat":
      return { widthIn: 7, heightIn: 5 };
    case "ansi-warning":
      return { widthIn: 5, heightIn: 3.5 };
    case "ansi-caution":
    case "reflective":
    case "kit":
      return { widthIn: 10, heightIn: 7 };
    case "die-cut":
    case "fleet":
      return { widthIn: widthIn ?? 5, heightIn: heightIn ?? 5 };
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
}

export function DecalPreview({
  kind,
  className = "",
  artworkUrl,
  widthIn,
  heightIn,
  materialSheen = "gloss",
}: DecalPreviewProps) {
  const size = ansiSize(kind, widthIn, heightIn);
  const ratio = Math.max(0.35, Math.min(2.4, size.widthIn / size.heightIn));
  const sheen =
    materialSheen === "matte"
      ? "from-white/10 to-transparent"
      : materialSheen === "reflective"
        ? "from-white/35 via-transparent to-white/15"
        : materialSheen === "polycarbonate"
          ? "from-white/25 to-transparent"
          : materialSheen === "laminate"
            ? "from-white/10 to-transparent"
            : "from-white/20 to-transparent";

  let face: ReactNode;
  switch (kind) {
    case "ansi-danger":
    case "ansi-warning":
    case "ansi-caution":
    case "ansi-notice":
    case "loto":
    case "reflective":
    case "hardhat":
      face = <AnsiDecal spec={PREVIEW_SPECS[kind]} widthIn={size.widthIn} heightIn={size.heightIn} />;
      break;
    case "die-cut":
      face = (
        <svg viewBox="0 0 220 220" className="h-full w-full">
          <circle cx="110" cy="110" r="96" fill="#111" />
          <circle cx="110" cy="110" r="86" fill="#FF8200" />
          <circle cx="110" cy="110" r="74" fill="#fff" />
          <text x="110" y="104" textAnchor="middle" fill="#111" fontSize="22" fontFamily="cursive">
            SAFETY
          </text>
          <text x="110" y="132" textAnchor="middle" fill="#FF8200" fontSize="20" fontWeight="800">
            DECALS
          </text>
        </svg>
      );
      break;
    case "fleet":
      face = (
        <svg viewBox="0 0 260 160" className="h-full w-full">
          <rect x="6" y="6" width="248" height="148" rx="6" fill="#111" />
          <rect x="16" y="16" width="228" height="128" fill="#FF8200" />
          <text x="130" y="70" textAnchor="middle" fill="#111" fontSize="22" fontWeight="800">
            TYE&apos;S FLEET
          </text>
          <text x="130" y="100" textAnchor="middle" fill="#111" fontSize="14" fontWeight="700">
            USDOT 000000
          </text>
        </svg>
      );
      break;
    case "kit":
      face = (
        <div className="grid h-full w-full grid-cols-2 gap-1 p-1">
          <AnsiDecal spec={PREVIEW_SPECS["ansi-danger"]} widthIn={7} heightIn={5} />
          <AnsiDecal spec={PREVIEW_SPECS["ansi-warning"]} widthIn={7} heightIn={5} />
          <AnsiDecal spec={PREVIEW_SPECS["ansi-caution"]} widthIn={7} heightIn={5} />
          <AnsiDecal spec={PREVIEW_SPECS["ansi-notice"]} widthIn={7} heightIn={5} />
        </div>
      );
      break;
    default: {
      const exhaustive: never = kind;
      face = exhaustive;
    }
  }

  const isAnsi =
    kind === "ansi-danger" ||
    kind === "ansi-warning" ||
    kind === "ansi-caution" ||
    kind === "ansi-notice" ||
    kind === "loto" ||
    kind === "reflective" ||
    kind === "hardhat" ||
    kind === "kit";

  return (
    <div
      className={`relative overflow-hidden ${isAnsi ? "bg-white" : "bg-sd-gray"} ${className}`}
      style={{ aspectRatio: `${ratio}` }}
    >
      {artworkUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={artworkUrl} alt="Uploaded artwork preview" className="h-full w-full object-contain p-3" />
      ) : (
        <div className="flex h-full w-full items-center justify-center">{face}</div>
      )}
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${sheen}`} />
    </div>
  );
}
