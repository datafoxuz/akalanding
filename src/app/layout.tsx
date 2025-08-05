import type { Metadata } from "next";
import { PropsWithChildren } from "react";
import localFont from "next/font/local";
import "./globals.css";

const aeonik = localFont({
  src: [
    { path: "./fonts/aeonik/weight_400.otf", weight: "400", style: "normal" },
    { path: "./fonts/aeonik/weight_500.otf", weight: "500", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Aka Taxi - Viloyatlar aro taksi xizmati",
  description:
    "Aka Taxi — bu viloyatlararo taksi xizmati bo’lib, ilova yordamida viloyatlarga taksini pitakka bormasdan, istalgan vaqtda topishingiz mumkin.",
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={aeonik.className}>{children}</body>
    </html>
  );
}
