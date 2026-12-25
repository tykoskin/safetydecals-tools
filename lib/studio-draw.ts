import type { AnsiSignal, StudioMode } from "@/lib/types";

export interface StudioDrawState {
  mode: StudioMode;
  signal: AnsiSignal;
  headline: string;
  body: string;
  width: number;
  height: number;
  cornerRadius: number;
  showBorder: boolean;
  showWatermark: boolean;
  logo?: HTMLImageElement | null;
  logoScale: number;
  logoX: number;
  logoY: number;
}

function headerColors(signal: AnsiSignal): { bg: string; fg: string } {
  switch (signal) {
    case "DANGER":
      return { bg: "#D92D20", fg: "#FFFFFF" };
    case "WARNING":
      return { bg: "#FF8200", fg: "#111111" };
    case "CAUTION":
      return { bg: "#FACC15", fg: "#111111" };
    case "NOTICE":
      return { bg: "#1D4ED8", fg: "#FFFFFF" };
    default: {
      const exhaustive: never = signal;
      return exhaustive;
    }
  }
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

export function drawStudio(canvas: HTMLCanvasElement, state: StudioDrawState) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pxPerInch = 80;
  const width = Math.max(160, Math.round(state.width * pxPerInch));
  const height = Math.max(160, Math.round(state.height * pxPerInch));
  canvas.width = width;
  canvas.height = height;

  ctx.clearRect(0, 0, width, height);
  const radius = (state.cornerRadius / 100) * Math.min(width, height) * 0.2;
  roundRect(ctx, 0, 0, width, height, radius);
  ctx.save();
  ctx.clip();

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  let contentTop = 24;
  if (state.mode === "ansi") {
    const headerH = Math.max(56, height * 0.2);
    const colors = headerColors(state.signal);
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, headerH);

    const tri = headerH * 0.62;
    const tx = 18;
    const ty = headerH / 2;
    ctx.beginPath();
    ctx.moveTo(tx + tri / 2, ty - tri / 2);
    ctx.lineTo(tx + tri, ty + tri / 2);
    ctx.lineTo(tx, ty + tri / 2);
    ctx.closePath();
    ctx.fillStyle = "#FACC15";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#111111";
    ctx.stroke();
    ctx.fillStyle = "#111111";
    ctx.font = `800 ${Math.round(tri * 0.55)}px Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("!", tx + tri / 2, ty + tri * 0.22);

    ctx.fillStyle = colors.fg;
    ctx.font = `800 ${Math.round(headerH * 0.42)}px Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(state.signal, width / 2 + 10, headerH * 0.66);
    contentTop = headerH + 28;
  } else {
    ctx.fillStyle = "#FF8200";
    ctx.fillRect(0, 0, width, 10);
    contentTop = 36;
  }

  if (state.logo) {
    const maxW = width * 0.55 * state.logoScale;
    const scale = maxW / state.logo.width;
    const drawW = state.logo.width * scale;
    const drawH = state.logo.height * scale;
    const x = (state.logoX / 100) * (width - drawW);
    const y = contentTop + (state.logoY / 100) * Math.max(20, height * 0.28);
    ctx.drawImage(state.logo, x, y, drawW, drawH);
    contentTop = y + drawH + 16;
  }

  ctx.fillStyle = "#111111";
  ctx.textAlign = "center";
  ctx.font = `800 ${Math.max(18, Math.round(width * 0.055))}px Arial, sans-serif`;
  wrapText(ctx, state.headline.toUpperCase(), width / 2, contentTop + 10, width * 0.86, Math.max(22, width * 0.06));

  ctx.font = `500 ${Math.max(13, Math.round(width * 0.035))}px Arial, sans-serif`;
  ctx.fillStyle = "#1F2937";
  const bodyTop = contentTop + 10 + Math.max(28, width * 0.07);
  wrapText(ctx, state.body, width / 2, bodyTop, width * 0.84, Math.max(18, width * 0.042));

  if (state.showWatermark) {
    ctx.fillStyle = "rgba(17,17,17,0.45)";
    ctx.font = "600 11px Arial, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("www.safetydecals.com", width - 10, height - 10);
  }

  ctx.restore();

  if (state.showBorder) {
    roundRect(ctx, 2, 2, width - 4, height - 4, radius);
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#111111";
    ctx.stroke();
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const paragraphs = text.split("\n");
  let cursor = y;
  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let line = "";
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
  }
}
