"use client";

import type { ReactNode } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QuoteModal } from "@/components/QuoteModal";
import { CartProvider } from "@/lib/cart-context";
import { UiProvider } from "@/lib/ui-context";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <UiProvider>
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
        <QuoteModal />
      </UiProvider>
    </CartProvider>
  );
}
