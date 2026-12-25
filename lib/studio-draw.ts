import {
  ANSI_COLORS,
  ANSI_CORNER_INCHES,
  ANSI_HEADER_GROUP_RATIO,
  ANSI_HEADER_RATIO,
  ANSI_SIGNAL_HEIGHT_RATIO,
  footerText,
  signalSpec,
  type AnsiMessage,
} from "@/lib/ansi-spec";
import type { AnsiSignal, PictogramId, StudioMode } from "@/lib/types";

export interface StudioDrawState {
  mode: StudioMode;
  signal: AnsiSignal;
  pictogram: PictogramId;
  message: AnsiMessage;
  partNumber: string;
  revision: string;
  width: number;
  height: number;
  cornerRadius: number;
  showFooter: boolean;
  logo?: HTMLImageElement | null;
  logoScale: number;
  logoX: number;
  logoY: number;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawTriangle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke?: string,
) {
  const h = size * 0.88;
  ctx.beginPath();
  ctx.moveTo(cx, cy - h / 2);
  ctx.lineTo(cx + size / 2, cy + h / 2);
  ctx.lineTo(cx - size / 2, cy + h / 2);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = Math.max(2, size * 0.06);
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function drawAlertSymbol(
  ctx: CanvasRenderingContext2D,
  kind: "danger" | "warning" | "caution",
  x: number,
  y: number,
  size: number,
) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  switch (kind) {
    case "danger":
      drawTriangle(ctx, cx, cy, size, ANSI_COLORS.white, ANSI_COLORS.black);
      ctx.fillStyle = ANSI_COLORS.red;
      break;
    case "warning":
      drawTriangle(ctx, cx, cy, size, ANSI_COLORS.black);
      ctx.fillStyle = ANSI_COLORS.orange;
      break;
    case "caution":
      drawTriangle(ctx, cx, cy, size, ANSI_COLORS.black);
      ctx.fillStyle = ANSI_COLORS.yellow;
      break;
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
  ctx.font = `800 ${Math.round(size * 0.5)}px Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("!", cx, cy + size * 0.08);
}

function drawWarningTriangle(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  drawTriangle(ctx, x + size / 2, y + size / 2, size * 0.92, ANSI_COLORS.yellow, ANSI_COLORS.black);
}

function drawGear(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.fillStyle = ANSI_COLORS.black;
  ctx.beginPath();
  for (let i = 0; i < 16; i += 1) {
    const angle = (Math.PI * i) / 8 - Math.PI / 2;
    const radius = i % 2 === 0 ? r * 1.28 : r * 0.92;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = ANSI_COLORS.yellow;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.38, 0, Math.PI * 2);
  ctx.fill();
}

function drawPictogram(ctx: CanvasRenderingContext2D, id: PictogramId, x: number, y: number, size: number) {
  switch (id) {
    case "voltage":
      drawWarningTriangle(ctx, x, y, size);
      ctx.fillStyle = ANSI_COLORS.black;
      ctx.beginPath();
      ctx.moveTo(x + size * 0.54, y + size * 0.34);
      ctx.lineTo(x + size * 0.4, y + size * 0.58);
      ctx.lineTo(x + size * 0.5, y + size * 0.58);
      ctx.lineTo(x + size * 0.44, y + size * 0.8);
      ctx.lineTo(x + size * 0.64, y + size * 0.5);
      ctx.lineTo(x + size * 0.52, y + size * 0.5);
      ctx.closePath();
      ctx.fill();
      return;
    case "pinch":
      drawWarningTriangle(ctx, x, y, size);
      ctx.fillStyle = ANSI_COLORS.black;
      roundRect(ctx, x + size * 0.27, y + size * 0.4, size * 0.13, size * 0.32, size * 0.06);
      ctx.fill();
      roundRect(ctx, x + size * 0.6, y + size * 0.4, size * 0.13, size * 0.32, size * 0.06);
      ctx.fill();
      ctx.fillRect(x + size * 0.47, y + size * 0.5, size * 0.05, size * 0.2);
      ctx.fillRect(x + size * 0.53, y + size * 0.46, size * 0.045, size * 0.24);
      ctx.beginPath();
      ctx.moveTo(x + size * 0.2, y + size * 0.56);
      ctx.lineTo(x + size * 0.28, y + size * 0.51);
      ctx.lineTo(x + size * 0.28, y + size * 0.61);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + size * 0.8, y + size * 0.56);
      ctx.lineTo(x + size * 0.72, y + size * 0.51);
      ctx.lineTo(x + size * 0.72, y + size * 0.61);
      ctx.closePath();
      ctx.fill();
      return;
    case "machinery":
      drawWarningTriangle(ctx, x, y, size);
      drawGear(ctx, x + size * 0.42, y + size * 0.6, size * 0.1);
      drawGear(ctx, x + size * 0.6, y + size * 0.6, size * 0.1);
      return;
    case "hardhat":
      ctx.fillStyle = ANSI_COLORS.blue;
      ctx.beginPath();
      ctx.arc(x + size / 2, y + size / 2, size * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ANSI_COLORS.white;
      ctx.beginPath();
      ctx.ellipse(x + size / 2, y + size * 0.54, size * 0.2, size * 0.16, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(x + size * 0.22, y + size * 0.6, size * 0.56, size * 0.07);
      ctx.fillRect(x + size * 0.47, y + size * 0.36, size * 0.06, size * 0.2);
      return;
    case "hot":
      drawWarningTriangle(ctx, x, y, size);
      ctx.strokeStyle = ANSI_COLORS.black;
      ctx.lineWidth = size * 0.045;
      ctx.lineCap = "round";
      [0.38, 0.5, 0.62].forEach((px, index) => {
        ctx.beginPath();
        ctx.moveTo(x + size * px, y + size * 0.72);
        ctx.lineTo(x + size * px, y + size * (index === 1 ? 0.5 : 0.56));
        ctx.stroke();
      });
      return;
    case "forklift":
      drawWarningTriangle(ctx, x, y, size);
      ctx.fillStyle = ANSI_COLORS.black;
      ctx.fillRect(x + size * 0.34, y + size * 0.5, size * 0.22, size * 0.16);
      ctx.fillRect(x + size * 0.54, y + size * 0.42, size * 0.08, size * 0.24);
      ctx.beginPath();
      ctx.arc(x + size * 0.4, y + size * 0.7, size * 0.045, 0, Math.PI * 2);
      ctx.arc(x + size * 0.54, y + size * 0.7, size * 0.045, 0, Math.PI * 2);
      ctx.fill();
      return;
    case "lockout":
      drawWarningTriangle(ctx, x, y, size);
      ctx.fillStyle = ANSI_COLORS.black;
      ctx.fillRect(x + size * 0.4, y + size * 0.54, size * 0.2, size * 0.16);
      ctx.strokeStyle = ANSI_COLORS.black;
      ctx.lineWidth = size * 0.04;
      ctx.beginPath();
      ctx.arc(x + size * 0.5, y + size * 0.5, size * 0.07, Math.PI, 0);
      ctx.stroke();
      return;
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(/\s+/).filter(Boolean);
  let line = "";
  let cursor = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, cursor);
    cursor += lineHeight;
  }
  return cursor;
}

export function drawStudio(canvas: HTMLCanvasElement, state: StudioDrawState) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pxPerInch = 90;
  const width = Math.max(220, Math.round(state.width * pxPerInch));
  const height = Math.max(160, Math.round(state.height * pxPerInch));
  canvas.width = width;
  canvas.height = height;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = ANSI_COLORS.white;
  ctx.fillRect(0, 0, width, height);

  if (state.mode !== "ansi") {
    drawCustom(ctx, state, width, height);
    return;
  }

  const margin = Math.min(width, height) * 0.035;
  const border = Math.min(width, height) * 0.028;
  const radius =
    state.cornerRadius > 0
      ? (state.cornerRadius / 100) * ANSI_CORNER_INCHES * pxPerInch * 2.2
      : ANSI_CORNER_INCHES * pxPerInch;
  const innerX = margin + border / 2;
  const innerY = margin + border / 2;
  const innerW = width - innerX * 2;
  const innerH = height - innerY * 2;
  const headerH = innerH * ANSI_HEADER_RATIO;
  const spec = signalSpec(state.signal);
  const landscape = state.width >= state.height;

  ctx.save();
  roundRect(ctx, innerX, innerY, innerW, innerH, radius);
  ctx.clip();
  ctx.fillStyle = ANSI_COLORS.white;
  ctx.fillRect(innerX, innerY, innerW, innerH);
  ctx.fillStyle = spec.headerBg;
  ctx.fillRect(innerX, innerY, innerW, headerH);

  const signalSize = headerH * ANSI_SIGNAL_HEIGHT_RATIO;
  const symbolSize = headerH * 0.7;
  const groupW = innerW * ANSI_HEADER_GROUP_RATIO;
  const groupX = innerX + (innerW - groupW) / 2;
  const headerMidY = innerY + headerH / 2;
  if (spec.alertSymbol) {
    drawAlertSymbol(ctx, spec.alertSymbol, groupX, headerMidY - symbolSize / 2, symbolSize);
  }
  ctx.fillStyle = spec.headerFg;
  ctx.font = `${spec.italic ? "italic " : ""}800 ${Math.round(spec.label.length > 10 ? signalSize * 0.62 : signalSize)}px Arial, sans-serif`;
  ctx.textBaseline = "middle";
  if (spec.alertSymbol) {
    ctx.textAlign = "left";
    ctx.fillText(spec.label, groupX + symbolSize + groupW * 0.04, headerMidY);
  } else {
    ctx.textAlign = "center";
    ctx.fillText(spec.label, innerX + innerW / 2, headerMidY);
  }

  ctx.fillStyle = ANSI_COLORS.black;
  ctx.fillRect(innerX, innerY + headerH, innerW, Math.max(3, border * 0.7));

  const messageTop = innerY + headerH + border * 1.4;
  const footerH = state.showFooter ? Math.max(16, innerH * 0.07) : 10;
  const messageBottom = innerY + innerH - footerH;
  const picColW = landscape ? innerW * 0.3 : innerW;
  if (landscape) {
    ctx.fillRect(innerX + picColW, innerY + headerH, Math.max(3, border * 0.55), innerH - headerH);
  }
  const picSize = landscape
    ? Math.min(picColW * 0.78, (messageBottom - messageTop) * 0.78)
    : Math.min(innerW * 0.28, (messageBottom - messageTop) * 0.38);
  const picX = landscape ? innerX + (picColW - picSize) / 2 : innerX + (innerW - picSize) / 2;
  const picY = landscape ? messageTop + (messageBottom - messageTop - picSize) / 2 : messageTop + 8;
  drawPictogram(ctx, state.pictogram, picX, picY, picSize);

  if (state.logo) {
    const maxW = (landscape ? innerW - picColW : innerW) * 0.28 * state.logoScale;
    const scale = maxW / state.logo.width;
    const drawW = state.logo.width * scale;
    const drawH = state.logo.height * scale;
    const lx = (landscape ? innerX + picColW : innerX) + (state.logoX / 100) * Math.max(8, (landscape ? innerW - picColW : innerW) - drawW);
    const ly = messageTop + (state.logoY / 100) * Math.max(8, messageBottom - messageTop - drawH);
    ctx.drawImage(state.logo, lx, ly, drawW, drawH);
  }

  const textX = landscape ? innerX + picColW + 14 : innerX + 16;
  const textW = landscape ? innerW - picColW - 28 : innerW - 32;
  const textTop = landscape ? messageTop + 8 : picY + picSize + 8;
  const hazardSize = Math.min(signalSize / 1.5, Math.max(13, innerW * 0.038));
  const bodySize = Math.min(hazardSize * 0.78, Math.max(11, innerW * 0.028));
  ctx.fillStyle = ANSI_COLORS.black;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = `800 ${Math.round(hazardSize)}px Arial, sans-serif`;
  let cursor = wrapText(ctx, state.message.hazard.toUpperCase(), textX, textTop + hazardSize, textW, hazardSize + 3);
  ctx.font = `600 ${Math.round(bodySize)}px Arial, sans-serif`;
  cursor = wrapText(ctx, state.message.consequence, textX, cursor + 8, textW, bodySize + 3);
  wrapText(ctx, state.message.avoidance, textX, cursor + 6, textW, bodySize + 3);

  if (state.showFooter) {
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.font = `600 ${Math.max(10, Math.round(innerW * 0.018))}px Arial, sans-serif`;
    ctx.textAlign = "right";
    ctx.fillText(footerText(state.partNumber, state.revision), innerX + innerW - 10, innerY + innerH - 8);
  }
  ctx.restore();

  roundRect(ctx, innerX, innerY, innerW, innerH, radius);
  ctx.lineWidth = border;
  ctx.strokeStyle = ANSI_COLORS.black;
  ctx.stroke();
}

function drawCustom(
  ctx: CanvasRenderingContext2D,
  state: StudioDrawState,
  width: number,
  height: number,
) {
  ctx.fillStyle = ANSI_COLORS.orange;
  ctx.fillRect(0, 0, width, 12);
  if (state.logo) {
    const maxW = width * 0.5 * state.logoScale;
    const scale = maxW / state.logo.width;
    const drawW = state.logo.width * scale;
    const drawH = state.logo.height * scale;
    ctx.drawImage(
      state.logo,
      (state.logoX / 100) * (width - drawW),
      28 + (state.logoY / 100) * height * 0.3,
      drawW,
      drawH,
    );
  }
  ctx.fillStyle = ANSI_COLORS.black;
  ctx.textAlign = "center";
  ctx.font = `800 ${Math.max(18, Math.round(width * 0.055))}px Arial, sans-serif`;
  wrapText(ctx, state.message.hazard.toUpperCase(), width / 2, 80, width * 0.86, 26);
  ctx.font = `500 ${Math.max(13, Math.round(width * 0.035))}px Arial, sans-serif`;
  wrapText(ctx, `${state.message.consequence} ${state.message.avoidance}`, width / 2, 130, width * 0.84, 20);
  if (state.showFooter) {
    ctx.font = "600 12px Arial, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(footerText(state.partNumber, state.revision), width - 12, height - 12);
  }
}
