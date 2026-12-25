"use client";

import { useId } from "react";
import { AnsiPictogram } from "@/components/AnsiPictogram";
import {
  ANSI_COLORS,
  ANSI_CORNER_INCHES,
  ANSI_HEADER_GROUP_RATIO,
  ANSI_HEADER_RATIO,
  ANSI_SIGNAL_HEIGHT_RATIO,
  footerText,
  signalSpec,
  type AnsiDecalSpec,
} from "@/lib/ansi-spec";

interface AnsiDecalProps {
  spec: AnsiDecalSpec;
  widthIn: number;
  heightIn: number;
  className?: string;
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function AnsiDecal({ spec, widthIn, heightIn, className = "" }: AnsiDecalProps) {
  const clipId = useId().replace(/:/g, "");
  const landscape = widthIn >= heightIn;
  const vbW = 700;
  const vbH = Math.max(280, Math.round((700 * heightIn) / Math.max(widthIn, 0.5)));
  const margin = Math.min(vbW, vbH) * 0.035;
  const border = Math.min(vbW, vbH) * 0.028;
  const radius = Math.max(8, (ANSI_CORNER_INCHES / Math.min(widthIn, heightIn)) * Math.min(vbW, vbH));
  const innerX = margin + border / 2;
  const innerY = margin + border / 2;
  const innerW = vbW - innerX * 2;
  const innerH = vbH - innerY * 2;
  const headerH = innerH * ANSI_HEADER_RATIO;
  const signal = signalSpec(spec.signal);
  const signalSize = headerH * ANSI_SIGNAL_HEIGHT_RATIO;
  const symbolSize = headerH * 0.7;
  const groupW = innerW * ANSI_HEADER_GROUP_RATIO;
  const groupX = innerX + (innerW - groupW) / 2;
  const headerMidY = innerY + headerH / 2;
  const hasSymbol = signal.alertSymbol !== null;
  const wordX = hasSymbol ? groupX + symbolSize + groupW * 0.04 : innerX + innerW / 2;
  const messageTop = innerY + headerH + border * 1.4;
  const footerH = spec.showFooter ? Math.max(14, innerH * 0.07) : 8;
  const messageBottom = innerY + innerH - footerH;
  const picColW = landscape ? innerW * 0.3 : innerW;
  const picSize = landscape ? Math.min(picColW * 0.78, (messageBottom - messageTop) * 0.78) : Math.min(innerW * 0.28, (messageBottom - messageTop) * 0.38);
  const picX = landscape ? innerX + (picColW - picSize) / 2 : innerX + (innerW - picSize) / 2;
  const picY = landscape
    ? messageTop + (messageBottom - messageTop - picSize) / 2
    : messageTop + 8;
  const textX = landscape ? innerX + picColW + 14 : innerX + 16;
  const textW = landscape ? innerW - picColW - 28 : innerW - 32;
  const textTop = landscape ? messageTop + 10 : picY + picSize + 10;
  const hazardSize = Math.min(signalSize / 1.5, Math.max(13, innerW * 0.038));
  const bodySize = Math.min(hazardSize * 0.78, Math.max(11, innerW * 0.028));
  const maxChars = Math.max(16, Math.floor(textW / (bodySize * 0.52)));
  const hazardLines = wrapLines(spec.message.hazard.toUpperCase(), Math.max(12, Math.floor(textW / (hazardSize * 0.58))));
  const consequenceLines = wrapLines(spec.message.consequence, maxChars);
  const avoidanceLines = wrapLines(spec.message.avoidance, maxChars);

  return (
    <svg viewBox={`0 0 ${vbW} ${vbH}`} className={`h-full w-full ${className}`} role="img" aria-label={`${spec.signal} ${spec.message.hazard}`}>
      <rect width={vbW} height={vbH} fill={ANSI_COLORS.white} />
      <defs>
        <clipPath id={clipId}>
          <rect x={innerX} y={innerY} width={innerW} height={innerH} rx={radius} ry={radius} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x={innerX} y={innerY} width={innerW} height={innerH} fill={ANSI_COLORS.white} />
        <rect x={innerX} y={innerY} width={innerW} height={headerH} fill={signal.headerBg} />
        {signal.alertSymbol ? (
          <AlertSymbol
            kind={signal.alertSymbol}
            x={groupX}
            y={headerMidY - symbolSize / 2}
            size={symbolSize}
          />
        ) : null}
        <text
          x={wordX}
          y={headerMidY}
          fill={signal.headerFg}
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontStyle={signal.italic ? "italic" : "normal"}
          fontSize={signal.label.length > 10 ? signalSize * 0.62 : signalSize}
          textAnchor={hasSymbol ? "start" : "middle"}
          dominantBaseline="middle"
        >
          {signal.label}
        </text>
        <rect x={innerX} y={innerY + headerH} width={innerW} height={Math.max(3, border * 0.7)} fill={ANSI_COLORS.black} />
        {landscape ? (
          <rect
            x={innerX + picColW}
            y={innerY + headerH}
            width={Math.max(3, border * 0.55)}
            height={innerH - headerH}
            fill={ANSI_COLORS.black}
          />
        ) : null}
        <AnsiPictogram id={spec.pictogram} x={picX} y={picY} size={picSize} />
        {hazardLines.map((line, index) => (
          <text
            key={`h-${line}-${index}`}
            x={textX}
            y={textTop + hazardSize + index * (hazardSize + 3)}
            fill={ANSI_COLORS.black}
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="800"
            fontSize={hazardSize}
          >
            {line}
          </text>
        ))}
        {consequenceLines.map((line, index) => (
          <text
            key={`c-${line}-${index}`}
            x={textX}
            y={textTop + hazardLines.length * (hazardSize + 3) + 10 + bodySize + index * (bodySize + 3)}
            fill={ANSI_COLORS.black}
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="600"
            fontSize={bodySize}
          >
            {line}
          </text>
        ))}
        {avoidanceLines.map((line, index) => (
          <text
            key={`a-${line}-${index}`}
            x={textX}
            y={
              textTop +
              hazardLines.length * (hazardSize + 3) +
              16 +
              consequenceLines.length * (bodySize + 3) +
              bodySize +
              index * (bodySize + 3)
            }
            fill={ANSI_COLORS.black}
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="600"
            fontSize={bodySize}
          >
            {line}
          </text>
        ))}
        {spec.showFooter ? (
          <text
            x={innerX + innerW - 10}
            y={innerY + innerH - 8}
            fill={ANSI_COLORS.black}
            opacity="0.7"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize={Math.max(9, innerW * 0.018)}
            textAnchor="end"
          >
            {footerText(spec.partNumber, spec.revision)}
          </text>
        ) : null}
      </g>
      <rect
        x={innerX}
        y={innerY}
        width={innerW}
        height={innerH}
        rx={radius}
        ry={radius}
        fill="none"
        stroke={ANSI_COLORS.black}
        strokeWidth={border}
      />
    </svg>
  );
}

function AlertSymbol({
  kind,
  x,
  y,
  size,
}: {
  kind: "danger" | "warning" | "caution";
  x: number;
  y: number;
  size: number;
}) {
  const mid = x + size / 2;
  const top = y + size * 0.06;
  const bottom = y + size * 0.94;
  const left = x + size * 0.04;
  const right = x + size * 0.96;
  const bangY = y + size * 0.7;

  switch (kind) {
    case "danger":
      return (
        <g>
          <polygon points={`${mid},${top} ${right},${bottom} ${left},${bottom}`} fill={ANSI_COLORS.white} stroke={ANSI_COLORS.black} strokeWidth={size * 0.06} />
          <text x={mid} y={bangY} textAnchor="middle" fill={ANSI_COLORS.red} fontFamily="Arial, sans-serif" fontWeight="800" fontSize={size * 0.52}>
            !
          </text>
        </g>
      );
    case "warning":
      return (
        <g>
          <polygon points={`${mid},${top} ${right},${bottom} ${left},${bottom}`} fill={ANSI_COLORS.black} />
          <text x={mid} y={bangY} textAnchor="middle" fill={ANSI_COLORS.orange} fontFamily="Arial, sans-serif" fontWeight="800" fontSize={size * 0.52}>
            !
          </text>
        </g>
      );
    case "caution":
      return (
        <g>
          <polygon points={`${mid},${top} ${right},${bottom} ${left},${bottom}`} fill={ANSI_COLORS.black} />
          <text x={mid} y={bangY} textAnchor="middle" fill={ANSI_COLORS.yellow} fontFamily="Arial, sans-serif" fontWeight="800" fontSize={size * 0.52}>
            !
          </text>
        </g>
      );
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
}
