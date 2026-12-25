import type { Metadata } from "next";
import { Barlow, Oswald, Pacifico } from "next/font/google";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "SafetyDecals.com | Custom Decals, ANSI Labels & Live Pricing",
  description:
    "Order custom vinyl decals, ANSI Z535 safety labels, reflective equipment marks, and fleet graphics with live pricing. Printed in Ludington, MI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${barlow.variable} ${oswald.variable} ${pacifico.variable} antialiased`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
