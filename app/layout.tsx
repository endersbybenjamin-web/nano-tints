import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nano Tints — Smart Adjustable Window Tint | Instant Privacy & UV Protection",
  description: "Upgrade your car windows with smart adjustable tint. Instantly switch between 5% and 70% shade. Blocks 99% UV and up to 90% infrared heat. Shop NanoTint Gen II and Pro.",
  keywords: "smart window tint, adjustable car tint, nanotint, smart blackout tint, UV protection film, heat rejection tint, SPD tint",
  openGraph: { title: "Nano Tints — Smart Adjustable Window Tint", description: "Instantly switch between 5% and 70% shade. Blocks 99% UV.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
