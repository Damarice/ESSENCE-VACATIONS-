import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { site } from "@/data/site";
import { getNav } from "@/lib/nav";
import { LazyWidgets } from "@/components/widgets/LazyWidgets";
import { Analytics } from "@vercel/analytics/next"

const headingFont = Cormorant_Garamond({ variable: "--font-heading", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const bodyFont = Manrope({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const description = "Luxury safaris, bespoke holidays, beach escapes, honeymoons and personalised travel experiences across Kenya and selected East African destinations.";
const socialImage = site.url ? new URL("/images/hero-kenya.jpg", site.url).toString() : undefined;
export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url), alternates: { canonical: "/" } } : {}),
  title: { default: `${site.name} | Luxury East African Travel`, template: `%s | ${site.shortName}` },
  description,
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
  openGraph: {
    title: `${site.name} | Luxury East African Travel`,
    description,
    siteName: site.name,
    type: "website",
    ...(site.url ? { url: new URL("/", site.url).toString() } : {}),
    ...(socialImage ? { images: [{ url: socialImage }] } : {}),
  },
  twitter: { card: "summary_large_image", title: `${site.name} | Luxury East African Travel`, description, ...(socialImage ? { images: [socialImage] } : {}) },
};
export const viewport: Viewport = { themeColor: "#102B46", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Navbar items={getNav()} />
        <main id="main">{children}</main>
        <Footer />
        <LazyWidgets />
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}