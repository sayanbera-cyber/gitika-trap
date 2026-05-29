import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gitika: Two Sides of Magic",
  description: "A cinematic appreciation website celebrating Gitika's glamorous and cute sides.",
  openGraph: {
    title: "Gitika: Two Sides of Magic",
    description: "One person. Two beautiful worlds.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
