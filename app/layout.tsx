import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter_Tight } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/lib/cart";
import { Reveal } from "@/components/Reveal";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", axes: ["opsz", "wdth"] });
const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-serif" });
const body = Inter_Tight({ subsets: ["latin"], variable: "--font-body" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://preppereats.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PrepperEats | Freeze-Dried Candy from Eastern NC",
    template: "%s | PrepperEats",
  },
  description:
    "Small-batch freeze-dried candy, seasonal treats and freeze-dried fruit, made in Eastern North Carolina. Shop online or find us at local stores and festivals.",
  openGraph: {
    type: "website",
    siteName: "PrepperEats",
    title: "PrepperEats | Freeze-Dried Candy from Eastern NC",
    description: "Small-batch freeze-dried candy and treats, made in Eastern NC.",
  },
};

export const viewport: Viewport = { themeColor: "#0d0b12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>
        <CartProvider>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Reveal />
        </CartProvider>
      </body>
    </html>
  );
}
