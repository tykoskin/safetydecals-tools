"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useUi } from "@/lib/ui-context";
import {
  ANSI_SIGNALS,
  PICTOGRAMS,
  defaultMessage,
  defaultPartNumber,
  defaultPictogram,
} from "@/lib/ansi-spec";
import { MATERIALS, SIZE_PRESETS, calculatePrice, formatMoney } from "@/lib/pricing";
import { drawStudio } from "@/lib/studio-draw";
import type { AnsiSignal, MaterialId, PictogramId, SavedDesign, StudioMode } from "@/lib/types";

const STEPS = ["Step 1: Size & Material", "Step 2: ANSI Header, Logo & Text", "Step 3: Live Pricing & Order"] as const;
const SAVE_KEY = "sd-saved-designs-v1";
const ORDER_KEY = "sd-studio-order-v1";

export function DesignStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const router = useRouter();
  const { addItem } = useCart();
  const { openCart } = useUi();
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<StudioMode>("ansi");
  const [signal, setSignal] = useState<AnsiSignal>("DANGER");
  const [pictogram, setPictogram] = useState<PictogramId>("pinch");
  const [hazard, setHazard] = useState("PINCH POINT.");
  const [consequence, setConsequence] = useState("Moving parts can crush or sever hands.");
  const [avoidance, setAvoidance] = useState("Keep hands clear. Lock out and tag out power before servicing.");
  const [partNumber, setPartNumber] = useState("SD-104001");
  const [revision, setRevision] = useState("A");
  const [width, setWidth] = useState(7);
  const [height, setHeight] = useState(5);
  const [material, setMaterial] = useState<MaterialId>("cast");
  const [quantity, setQuantity] = useState(50);
  const [cornerRadius, setCornerRadius] = useState(45);
  const [showFooter, setShowFooter] = useState(true);
  const [logoScale, setLogoScale] = useState(0.7);
  const [logoX, setLogoX] = useState(70);
  const [logoY, setLogoY] = useState(8);
  const [logoDataUrl, setLogoDataUrl] = useState<string | undefined>();
  const [logoImage, setLogoImage] = useState<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const quote = useMemo(
    () => calculatePrice({ width, height, quantity, material, cut: "rounded" }),
    [width, height, quantity, material],
  );

  useEffect(() => {
    if (!logoDataUrl) {
      setLogoImage(null);
      return;
    }
    const image = new Image();
    image.onload = () => setLogoImage(image);
    image.src = logoDataUrl;
  }, [logoDataUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawStudio(canvas, {
      mode,
      signal,
      pictogram,
      message: { hazard, consequence, avoidance },
      partNumber,
      revision,
      width,
      height,
      cornerRadius,
      showFooter,
      logo: logoImage,
      logoScale,
      logoX,
      logoY,
    });
  }, [
    mode,
    signal,
    pictogram,
    hazard,
    consequence,
    avoidance,
    partNumber,
    revision,
    width,
    height,
    cornerRadius,
    showFooter,
    logoImage,
    logoScale,
    logoX,
    logoY,
  ]);

  function applySignal(next: AnsiSignal) {
    const nextPictogram = defaultPictogram(next);
    const message = defaultMessage(next, nextPictogram);
    setSignal(next);
    setPictogram(nextPictogram);
    setHazard(message.hazard);
    setConsequence(message.consequence);
    setAvoidance(message.avoidance);
    setPartNumber(defaultPartNumber(next));
  }

  function applyPictogram(next: PictogramId) {
    const message = defaultMessage(signal, next);
    setPictogram(next);
    setHazard(message.hazard);
    setConsequence(message.consequence);
    setAvoidance(message.avoidance);
  }

  function proofDataUrl() {
    return canvasRef.current?.toDataURL("image/png") ?? "";
  }

  function downloadProof() {
    const url = proofDataUrl();
    if (!url) return;
    const link = document.createElement("a");
    link.href = url;
    link.download = `safetydecals-proof-${signal.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.click();
    setStatus("PNG proof downloaded.");
  }

  function saveDesign() {
    const design: SavedDesign = {
      id: `design-${Date.now()}`,
      savedAt: new Date().toISOString(),
      mode,
      signal,
      headline: hazard,
      body: `${consequence} ${avoidance}`,
      pictogram,
      consequence,
      avoidance,
      partNumber,
      width,
      height,
      material,
      cornerRadius,
      showBorder: true,
      showWatermark: showFooter,
      logoScale,
      logoX,
      logoY,
      logoDataUrl,
      proofDataUrl: proofDataUrl(),
    };
    const existing = JSON.parse(localStorage.getItem(SAVE_KEY) || "[]") as SavedDesign[];
    localStorage.setItem(SAVE_KEY, JSON.stringify([design, ...existing].slice(0, 12)));
    setStatus("Design saved in this browser.");
  }

  function continueToOrder() {
    const thumbnail = proofDataUrl();
    sessionStorage.setItem(
      ORDER_KEY,
      JSON.stringify({
        name: mode === "ansi" ? `Custom ANSI ${signal} Decal` : "Custom Brand / Fleet Decal",
        sku: mode === "ansi" ? partNumber : "SD-STUDIO-CUSTOM",
        width,
        height,
        material,
        thumbnail,
        notes: `${hazard} ${consequence} ${avoidance}`,
      }),
    );
    addItem({
      productSlug: "studio-custom",
      name: mode === "ansi" ? `Custom ANSI ${signal} Decal` : "Custom Brand / Fleet Decal",
      sku: mode === "ansi" ? partNumber : "SD-STUDIO-CUSTOM",
      width,
      height,
      quantity,
      material,
      cut: "rounded",
      thumbnail,
      notes: hazard,
    });
    openCart();
    router.push("/configure/studio-custom");
  }

  function onLogo(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setLogoDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-xs font-bold tracking-[0.18em] text-sd-orange uppercase">ANSI Z535 Design Studio</p>
      <h1 className="mt-1 font-display text-3xl font-semibold">Build a proof in three steps</h1>

      <ol className="mt-6 grid gap-2 sm:grid-cols-3">
        {STEPS.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => setStep(index)}
              className={`w-full rounded-full px-3 py-2 text-left text-sm font-semibold ${
                step === index ? "bg-sd-black text-white" : "bg-sd-gray"
              }`}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-sd-gray">
        <div className="h-full bg-sd-orange" style={{ width: `${((step + 1) / 3) * 100}%` }} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-sd-border bg-white p-4">
          <canvas ref={canvasRef} className="mx-auto max-h-[560px] w-full object-contain" />
        </div>

        <div className="space-y-5">
          {step === 0 ? (
            <>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setMode("ansi")}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "ansi" ? "bg-sd-black text-white" : "border"}`}
                >
                  ANSI Z535 Safety Decal
                </button>
                <button
                  type="button"
                  onClick={() => setMode("custom")}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "custom" ? "bg-sd-black text-white" : "border"}`}
                >
                  Custom Brand / Fleet Decal
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {SIZE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setWidth(preset.width);
                      setHeight(preset.height);
                    }}
                    className="rounded-full border px-3 py-1.5 text-sm font-semibold"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs font-semibold">
                  Custom width (in)
                  <input
                    type="number"
                    value={width}
                    min={0.5}
                    step={0.25}
                    onChange={(event) => setWidth(Number(event.target.value))}
                    className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Custom height (in)
                  <input
                    type="number"
                    value={height}
                    min={0.5}
                    step={0.25}
                    onChange={(event) => setHeight(Number(event.target.value))}
                    className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                  />
                </label>
              </div>
              <select
                value={material}
                onChange={(event) => setMaterial(event.target.value as MaterialId)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
              >
                {MATERIALS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </>
          ) : null}

          {step === 1 ? (
            <>
              {mode === "ansi" ? (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    {ANSI_SIGNALS.map((item) => (
                      <button
                        key={item.signal}
                        type="button"
                        onClick={() => applySignal(item.signal)}
                        className={`rounded-lg px-3 py-2 text-sm font-bold ${
                          item.signal === "DANGER"
                            ? "bg-sd-danger text-white"
                            : item.signal === "WARNING"
                              ? "bg-sd-orange text-sd-black"
                              : item.signal === "CAUTION"
                                ? "bg-sd-caution text-sd-black"
                                : item.signal === "NOTICE"
                                  ? "bg-sd-notice italic text-white"
                                  : item.signal === "SAFETY INSTRUCTIONS"
                                    ? "bg-sd-green text-white"
                                    : ""
                        } ${signal === item.signal ? "ring-2 ring-sd-black" : ""}`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <label className="block text-sm font-semibold">
                    Pictogram
                    <select
                      value={pictogram}
                      onChange={(event) => applyPictogram(event.target.value as PictogramId)}
                      className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                    >
                      {PICTOGRAMS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              ) : null}
              <label className="block text-sm font-semibold">
                Upload logo / image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml"
                  className="mt-1 block w-full text-sm"
                  onChange={(event) => onLogo(event.target.files?.[0])}
                />
              </label>
              <label className="block text-xs font-semibold">
                Logo scale
                <input
                  type="range"
                  min={0.3}
                  max={1.2}
                  step={0.05}
                  value={logoScale}
                  onChange={(event) => setLogoScale(Number(event.target.value))}
                  className="mt-2 h-8 w-full"
                />
              </label>
              <label className="block text-xs font-semibold">
                Logo X
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={logoX}
                  onChange={(event) => setLogoX(Number(event.target.value))}
                  className="mt-2 h-8 w-full"
                />
              </label>
              <label className="block text-xs font-semibold">
                Logo Y
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={logoY}
                  onChange={(event) => setLogoY(Number(event.target.value))}
                  className="mt-2 h-8 w-full"
                />
              </label>
              <label className="block text-sm font-semibold">
                Hazard
                <input
                  value={hazard}
                  onChange={(event) => setHazard(event.target.value)}
                  className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                />
              </label>
              <label className="block text-sm font-semibold">
                Consequence
                <textarea
                  value={consequence}
                  onChange={(event) => setConsequence(event.target.value)}
                  rows={2}
                  className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                />
              </label>
              <label className="block text-sm font-semibold">
                Avoidance
                <textarea
                  value={avoidance}
                  onChange={(event) => setAvoidance(event.target.value)}
                  rows={2}
                  className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                />
              </label>
              <label className="block text-xs font-semibold">
                Corner radius
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={cornerRadius}
                  onChange={(event) => setCornerRadius(Number(event.target.value))}
                  className="mt-2 h-8 w-full"
                />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="h-5 w-5"
                  checked={showFooter}
                  onChange={(event) => setShowFooter(event.target.checked)}
                />
                SafetyDecals footer
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs font-semibold">
                  Part number
                  <input
                    value={partNumber}
                    onChange={(event) => setPartNumber(event.target.value)}
                    className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                  />
                </label>
                <label className="text-xs font-semibold">
                  Revision
                  <input
                    value={revision}
                    onChange={(event) => setRevision(event.target.value)}
                    className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                  />
                </label>
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <div className="rounded-2xl bg-sd-black p-4 text-white">
                <p className="text-xs tracking-wide text-sd-orange uppercase">Live price · setup included</p>
                <p className="font-display text-3xl">{formatMoney(quote.unitPrice)} / pc</p>
                <p className="text-sm text-slate-300">
                  {quantity} pcs · Total {formatMoney(quote.total)}
                </p>
              </div>
              <label className="block text-sm font-semibold">
                Quantity
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  className="mt-1 w-full rounded-lg border px-3 py-2 font-normal"
                />
              </label>
            </>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={downloadProof} className="rounded-full border px-4 py-2 text-sm font-semibold">
              Download PNG Proof
            </button>
            <button type="button" onClick={saveDesign} className="rounded-full border px-4 py-2 text-sm font-semibold">
              Save Design
            </button>
            {step < 2 ? (
              <button
                type="button"
                onClick={() => setStep((value) => value + 1)}
                className="rounded-full bg-sd-orange px-4 py-2 text-sm font-semibold text-white"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={continueToOrder}
                className="rounded-full bg-sd-orange px-4 py-2 text-sm font-semibold text-white"
              >
                Continue to Live Pricing & Order
              </button>
            )}
          </div>
          {status ? <p className="text-sm text-green-700">{status}</p> : null}
        </div>
      </div>
    </div>
  );
}
