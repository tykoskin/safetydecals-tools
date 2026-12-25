import { ANSI_COLORS } from "@/lib/ansi-spec";
import type { PictogramId } from "@/lib/types";

interface AnsiPictogramProps {
  id: PictogramId;
  x: number;
  y: number;
  size: number;
}

function Gear({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const teeth = 8;
  const points: string[] = [];
  for (let i = 0; i < teeth * 2; i += 1) {
    const angle = (Math.PI * i) / teeth - Math.PI / 2;
    const radius = i % 2 === 0 ? r * 1.28 : r * 0.92;
    points.push(`${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`);
  }
  return (
    <>
      <polygon points={points.join(" ")} fill={ANSI_COLORS.black} />
      <circle cx={cx} cy={cy} r={r * 0.38} fill={ANSI_COLORS.yellow} />
    </>
  );
}

function WarningTriangle({ size }: { size: number }) {
  const pad = size * 0.06;
  const top = pad;
  const bottom = size - pad;
  const left = pad;
  const right = size - pad;
  const mid = size / 2;
  return (
    <polygon
      points={`${mid},${top} ${right},${bottom} ${left},${bottom}`}
      fill={ANSI_COLORS.yellow}
      stroke={ANSI_COLORS.black}
      strokeWidth={size * 0.07}
      strokeLinejoin="round"
    />
  );
}

export function AnsiPictogram({ id, x, y, size }: AnsiPictogramProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <PictogramBody id={id} size={size} />
    </g>
  );
}

function PictogramBody({ id, size }: { id: PictogramId; size: number }) {
  switch (id) {
    case "voltage":
      return (
        <>
          <WarningTriangle size={size} />
          <polygon
            points={`${size * 0.54},${size * 0.34} ${size * 0.4},${size * 0.58} ${size * 0.5},${size * 0.58} ${size * 0.44},${size * 0.8} ${size * 0.64},${size * 0.5} ${size * 0.52},${size * 0.5}`}
            fill={ANSI_COLORS.black}
          />
        </>
      );
    case "pinch":
      return (
        <>
          <WarningTriangle size={size} />
          <rect x={size * 0.27} y={size * 0.4} width={size * 0.13} height={size * 0.32} rx={size * 0.06} fill={ANSI_COLORS.black} />
          <rect x={size * 0.6} y={size * 0.4} width={size * 0.13} height={size * 0.32} rx={size * 0.06} fill={ANSI_COLORS.black} />
          <path
            d={`M${size * 0.47} ${size * 0.7} v-${size * 0.16} c0-${size * 0.05} ${size * 0.06}-${size * 0.05} ${size * 0.06} 0 v${size * 0.08} h${size * 0.035} v-${size * 0.1} c0-${size * 0.04} ${size * 0.05}-${size * 0.04} ${size * 0.05} 0 v${size * 0.18} h-${size * 0.145} z`}
            fill={ANSI_COLORS.black}
          />
          <polygon points={`${size * 0.2},${size * 0.56} ${size * 0.28},${size * 0.51} ${size * 0.28},${size * 0.61}`} fill={ANSI_COLORS.black} />
          <polygon points={`${size * 0.8},${size * 0.56} ${size * 0.72},${size * 0.51} ${size * 0.72},${size * 0.61}`} fill={ANSI_COLORS.black} />
        </>
      );
    case "machinery":
      return (
        <>
          <WarningTriangle size={size} />
          <Gear cx={size * 0.42} cy={size * 0.6} r={size * 0.1} />
          <Gear cx={size * 0.6} cy={size * 0.6} r={size * 0.1} />
        </>
      );
    case "hardhat":
      return (
        <>
          <circle cx={size / 2} cy={size / 2} r={size * 0.44} fill={ANSI_COLORS.blue} />
          <path
            d={`M${size * 0.3} ${size * 0.56} c${size * 0.02}-${size * 0.2} ${size * 0.38}-${size * 0.2} ${size * 0.4} 0 h${size * 0.04} v${size * 0.05} h-${size * 0.48} v-${size * 0.05} z`}
            fill={ANSI_COLORS.white}
          />
          <rect x={size * 0.22} y={size * 0.6} width={size * 0.56} height={size * 0.07} rx={size * 0.03} fill={ANSI_COLORS.white} />
          <rect x={size * 0.47} y={size * 0.36} width={size * 0.06} height={size * 0.2} rx={size * 0.02} fill={ANSI_COLORS.white} />
        </>
      );
    case "hot":
      return (
        <>
          <WarningTriangle size={size} />
          <path
            d={`M${size * 0.38} ${size * 0.72} v-${size * 0.16} M${size * 0.5} ${size * 0.72} v-${size * 0.22} M${size * 0.62} ${size * 0.72} v-${size * 0.16}`}
            stroke={ANSI_COLORS.black}
            strokeWidth={size * 0.045}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M${size * 0.34} ${size * 0.5} q${size * 0.04}-${size * 0.08} 0-${size * 0.14} M${size * 0.5} ${size * 0.46} q${size * 0.04}-${size * 0.08} 0-${size * 0.14} M${size * 0.66} ${size * 0.5} q${size * 0.04}-${size * 0.08} 0-${size * 0.14}`}
            stroke={ANSI_COLORS.black}
            strokeWidth={size * 0.035}
            fill="none"
          />
        </>
      );
    case "forklift":
      return (
        <>
          <WarningTriangle size={size} />
          <rect x={size * 0.34} y={size * 0.5} width={size * 0.22} height={size * 0.16} fill={ANSI_COLORS.black} />
          <rect x={size * 0.54} y={size * 0.42} width={size * 0.08} height={size * 0.24} fill={ANSI_COLORS.black} />
          <rect x={size * 0.62} y={size * 0.4} width={size * 0.1} height={size * 0.05} fill={ANSI_COLORS.black} />
          <circle cx={size * 0.4} cy={size * 0.7} r={size * 0.045} fill={ANSI_COLORS.black} />
          <circle cx={size * 0.54} cy={size * 0.7} r={size * 0.045} fill={ANSI_COLORS.black} />
        </>
      );
    case "lockout":
      return (
        <>
          <WarningTriangle size={size} />
          <rect x={size * 0.4} y={size * 0.54} width={size * 0.2} height={size * 0.16} rx={size * 0.02} fill={ANSI_COLORS.black} />
          <path
            d={`M${size * 0.44} ${size * 0.54} v-${size * 0.08} a${size * 0.06} ${size * 0.06} 0 0 1 ${size * 0.12} 0 v${size * 0.08}`}
            fill="none"
            stroke={ANSI_COLORS.black}
            strokeWidth={size * 0.04}
          />
        </>
      );
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}
