"use client";

import { FormEvent, useState } from "react";
import { formatMoney } from "@/lib/pricing";
import { useCart } from "@/lib/cart-context";
import { useUi } from "@/lib/ui-context";

export function CartDrawer() {
  const { cartOpen, closeCart } = useUi();
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  if (!cartOpen) return null;

  function onCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const company = String(data.get("company") || "your team");
    setConfirmed(
      `Demo order received for ${company}. No payment was collected. A SafetyDecals specialist would send a proof and PO confirmation.`,
    );
    clearCart();
    setCheckout(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={closeCart}>
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl max-[480px]:max-w-none"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-sd-border px-4 py-4">
          <h2 className="font-display text-xl font-semibold">Cart</h2>
          <button type="button" onClick={closeCart} className="sd-focus text-sm font-semibold">
            Close
          </button>
        </div>
        <div className="flex-1 overflow-auto px-4 py-4">
          <p className="mb-3 rounded-lg bg-sd-gray px-3 py-2 text-xs text-slate-600">
            Interactive demo checkout. No payment is collected.
          </p>
          {confirmed ? <p className="mb-3 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">{confirmed}</p> : null}
          {items.length === 0 && !confirmed ? (
            <p className="text-sm text-slate-600">Your cart is empty. Configure a product or finish a studio proof.</p>
          ) : null}
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex gap-3 rounded-xl border border-sd-border p-3">
                {item.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.thumbnail} alt="" className="h-16 w-16 rounded-md object-cover" />
                ) : (
                  <div className="flex h-16 w-16 flex-col items-center justify-center rounded-md bg-sd-black px-1 text-center text-[9px] font-bold text-white">
                    <span className="text-sd-orange">SD</span>
                    <span className="line-clamp-2 leading-tight">{item.name}</span>
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.width}&quot; × {item.height}&quot; · {item.quantity} pcs
                  </p>
                  <p className="text-sm font-semibold">
                    {formatMoney(item.unitPrice)}/pc · {formatMoney(item.unitPrice * item.quantity)}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded border px-2 text-sm"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="text-sm">{item.quantity}</span>
                    <button
                      type="button"
                      className="rounded border px-2 text-sm"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="ml-auto text-xs font-semibold text-sd-danger"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-sd-border px-4 py-4">
          <div className="mb-3 flex items-center justify-between text-sm font-semibold">
            <span>Subtotal</span>
            <span>{formatMoney(subtotal)}</span>
          </div>
          {checkout ? (
            <form onSubmit={onCheckout} className="space-y-2">
              <input name="company" required placeholder="Company" className="w-full rounded-lg border px-3 py-2 text-sm" />
              <input name="email" type="email" required placeholder="Email" className="w-full rounded-lg border px-3 py-2 text-sm" />
              <input name="po" placeholder="PO number (optional)" className="w-full rounded-lg border px-3 py-2 text-sm" />
              <button type="submit" className="w-full rounded-full bg-sd-orange py-2.5 text-sm font-semibold text-white">
                Submit demo PO request
              </button>
            </form>
          ) : (
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => setCheckout(true)}
              className="w-full rounded-full bg-sd-black py-2.5 text-sm font-semibold text-white disabled:opacity-40"
            >
              Demo checkout / PO request
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
