import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GPC Avatar Maker",
  description: "Build your own GPC character avatar and download it as a PNG.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
