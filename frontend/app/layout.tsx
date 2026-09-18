import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishiflow | Smart Mandi Platform",
  description:
    "A smart agricultural procurement platform connecting farmers, mandi officers and government services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}