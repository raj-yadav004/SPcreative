import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SP Creative Home Interior | Premium Interior Designers Vastral Ahmedabad",
    template: "%s | SP Creative Home Interior"
  },
  description: "SP Creative Home Interior is a premium interior design studio in Vastral, Ahmedabad. We specialize in bespoke residential interiors, wardrobes, false ceilings, offices, and commercial spaces.",
  keywords: [
    "interior designer Vastral",
    "interior designer Ahmedabad",
    "SP Creative Home Interior",
    "home interior design Ahmedabad",
    "residential interior designer Gujarat",
    "commercial interior designer Ahmedabad",
    "budget friendly interior designer Ahmedabad"
  ],
  metadataBase: new URL("https://spcreativehome.com"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "SP Creative Home Interior | Premium Interior Designers Vastral Ahmedabad",
    description: "Premium home and office interior design services in Vastral, Ahmedabad. Custom wardrobes, dining rooms, modular kitchens, and turnkey execution.",
    url: "https://spcreativehome.com",
    siteName: "SP Creative Home Interior",
    locale: "en_IN",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg-light text-brand-bg-dark text-sans selection:bg-brand-accent selection:text-brand-bg-light relative">
        {/* Tactile Noise/Paper Grain Overlay */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.025] bg-grain z-50 hidden md:block" />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
