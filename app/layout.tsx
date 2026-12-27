import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { site } from "@/data/site";
import { getNav } from "@/lib/nav";
import { LazyWidgets } from "@/components/widgets/LazyWidgets";
import { Analytics } from "@vercel/analytics/next"

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const description = "Luxury safaris, bespoke holidays, beach escapes, honeymoons and personalised travel experiences in Kenya.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Luxury Kenyan Travel`, template: `%s | ${site.shortName}` },
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
  openGraph: { title: `${site.name} | Luxury Kenyan Travel`, description, url: "/", siteName: site.name, type: "website", images: [{ url: "/images/hero-kenya.jpg" }] },
  twitter: { card: "summary_large_image", title: `${site.name} | Luxury Kenyan Travel`, description, images: ["/images/hero-kenya.jpg"] },
};
export const viewport: Viewport = { themeColor: "#102B46", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${heading.variable} ${body.variable}`}>
      <body>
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