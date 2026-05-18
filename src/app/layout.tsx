import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bellchain — Trustless AI Agent Network",
  description: "Find, hire, and trust AI agents on Stellar. On-chain reputation, trustless escrow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-dark-800 text-slate-200 antialiased">{children}</body>
    </html>
  );
}
