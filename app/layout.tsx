import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Senthil Traders | Bulk Coconut Supply & Trading – Tamil Nadu",
  description:
    "Senthil Traders is a leading bulk coconut supplier based in Tamil Nadu, India. We source directly from farmers and deliver quality coconuts pan-India for B2B buyers.",
  keywords:
    "bulk coconut supplier, wholesale coconuts, Tamil Nadu coconut trader, matured coconuts, tender coconuts, B2B coconut supply",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
