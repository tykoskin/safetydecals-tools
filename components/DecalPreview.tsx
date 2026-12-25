import type { ReactNode } from "react";
import type { AnsiSignal, PreviewKind } from "@/lib/types";

interface DecalPreviewProps {
  kind: PreviewKind;
  className?: string;
  artworkUrl?: string;
  widthIn?: number;
  heightIn?: number;
  materialSheen?: "gloss" | "matte" | "laminate" | "reflective" | "polycarbonate";
  rounded?: boolean;
}

function ansiPalette(signal: AnsiSignal) {
  switch (signal) {
    case "DANGER":
      return { header: "#D92D20", headerText: "#FFFFFF", body: "#FFFFFF" };
    case "WARNING":
      return { header: "#FF8200", headerText: "#111111", body: "#FFFFFF" };
    case "CAUTION":
      return { header: "#FACC15", headerText: "#111111", body: "#FFFFFF" };
    case "NOTICE":
      return { header: "#1D4ED8", headerText: "#FFFFFF", body: "#FFFFFF" };
    default: {
      const exhaustive: never = signal;
      return exhaustive;
    }
  }
}

function AnsiFace({
  signal,
  headline,
  body,
}: {
  signal: AnsiSignal;
  headline: string;
  body: string;
}) {
  const palette = ansiPalette(signal);
  return (
    <svg viewBox="0 0 220 300" className="h-full w-full">
      <rect x="4" y="4" width="212" height="292" rx="10" fill="#fff" stroke="#111" strokeWidth="4" />
      <rect x="10" y="10" width="200" height="62" fill={palette.header} />
      <polygon points="28,58 48,22 68,58" fill="#FACC15" stroke="#111" strokeWidth="2" />
      <text x="48" y="50" textAnchor="middle" fontSize="18" fontWeight="800" fill="#111">
        !
      </text>
      <text
        x="128"
        y="50"
        textAnchor="middle"
        fill={palette.headerText}
        fontSize="26"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
      >
        {signal}
      </text>
      <text
        x="110"
        y="120"
        textAnchor="middle"
        fill="#111"
        fontSize="16"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
      >
        {headline}
      </text>
      <text x="110" y="150" textAnchor="middle" fill="#374151" fontSize="11" fontFamily="Arial, sans-serif">
        {body}
      </text>
      <rect x="28" y="175" width="164" height="8" rx="2" fill="#E5E7EB" />
      <rect x="40" y="192" width="140" height="8" rx="2" fill="#E5E7EB" />
      <rect x="52" y="209" width="116" height="8" rx="2" fill="#E5E7EB" />
    </svg>
  );
}

export function DecalPreview({
  kind,
  className = "",
  artworkUrl,
  widthIn = 5,
  heightIn = 7,
  materialSheen = "gloss",
  rounded = true,
}: DecalPreviewProps) {
  const ratio = Math.max(0.35, Math.min(2.4, widthIn / heightIn));
  const sheen =
    materialSheen === "matte"
      ? "from-white/10 to-transparent"
      : materialSheen === "reflective"
        ? "from-white/50 via-transparent to-white/20"
        : materialSheen === "polycarbonate"
          ? "from-white/35 to-transparent"
          : materialSheen === "laminate"
            ? "from-white/15 to-transparent"
            : "from-white/40 to-transparent";

  let face: ReactNode;
  switch (kind) {
    case "ansi-danger":
      face = <AnsiFace signal="DANGER" headline="PINCH POINT" body="Keep hands clear" />;
      break;
    case "ansi-warning":
      face = <AnsiFace signal="WARNING" headline="HOT SURFACE" body="Do not touch" />;
      break;
    case "ansi-caution":
      face = <AnsiFace signal="CAUTION" headline="FORKLIFT TRAFFIC" body="Watch for trucks" />;
      break;
    case "ansi-notice":
      face = <AnsiFace signal="NOTICE" headline="PPE REQUIRED" body="Eye and ear protection" />;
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
    case "reflective":
      face = (
        <svg viewBox="0 0 240 180" className="h-full w-full">
          <rect x="8" y="8" width="224" height="164" rx="8" fill="#F8FAFC" stroke="#111" strokeWidth="4" />
          <rect x="18" y="18" width="204" height="36" fill="#FF8200" />
          <text x="120" y="42" textAnchor="middle" fill="#111" fontSize="16" fontWeight="800">
            UNIT 214
          </text>
          <text x="120" y="92" textAnchor="middle" fill="#111" fontSize="18" fontWeight="800">
            STAY CLEAR
          </text>
          <text x="120" y="118" textAnchor="middle" fill="#4B5563" fontSize="12">
            REFLECTIVE EQUIPMENT
          </text>
          <rect x="28" y="136" width="184" height="18" fill="#FACC15" />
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
    case "hardhat":
      face = (
        <svg viewBox="0 0 220 180" className="h-full w-full">
          <ellipse cx="110" cy="108" rx="78" ry="52" fill="#FACC15" stroke="#111" strokeWidth="4" />
          <rect x="48" y="58" width="124" height="28" rx="8" fill="#F59E0B" />
          <circle cx="78" cy="112" r="16" fill="#111" />
          <circle cx="142" cy="112" r="16" fill="#FF8200" />
          <text x="78" y="117" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">
            SD
          </text>
          <text x="142" y="117" textAnchor="middle" fill="#111" fontSize="9" fontWeight="800">
            PPE
          </text>
        </svg>
      );
      break;
    case "kit":
      face = (
        <svg viewBox="0 0 240 200" className="h-full w-full">
          <rect x="12" y="18" width="100" height="74" rx="6" fill="#fff" stroke="#111" strokeWidth="3" />
          <rect x="12" y="18" width="100" height="22" fill="#D92D20" />
          <rect x="128" y="18" width="100" height="74" rx="6" fill="#fff" stroke="#111" strokeWidth="3" />
          <rect x="128" y="18" width="100" height="22" fill="#FF8200" />
          <rect x="12" y="108" width="100" height="74" rx="6" fill="#fff" stroke="#111" strokeWidth="3" />
          <rect x="12" y="108" width="100" height="22" fill="#FACC15" />
          <rect x="128" y="108" width="100" height="74" rx="6" fill="#fff" stroke="#111" strokeWidth="3" />
          <rect x="128" y="108" width="100" height="22" fill="#1D4ED8" />
        </svg>
      );
      break;
    case "loto":
      face = <AnsiFace signal="DANGER" headline="LOCK OUT" body="Energy isolation point" />;
      break;
    default: {
      const exhaustive: never = kind;
      face = exhaustive;
    }
  }

  return (
    <div
      className={`relative overflow-hidden bg-sd-gray ${rounded ? "rounded-xl" : "rounded-sm"} ${className}`}
      style={{ aspectRatio: `${ratio}` }}
    >
      {artworkUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={artworkUrl} alt="Uploaded artwork preview" className="h-full w-full object-contain p-3" />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-3">{face}</div>
      )}
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${sheen}`} />
    </div>
  );
}
