import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casagrand Suncity Phase 3",
  description: "CASAGRAND’S FIRST EVER TOWNSHIP OF 40 ACRES IN A PRESTIGIOUS ROMAN THEMED RESIDENTIAL COMMUNITY",
  icons: { icon: "/media/favicon.png", apple: "/media/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#16291f" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
