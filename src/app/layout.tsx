import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/playfair-display/600-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";

export const viewport: Viewport = {
  themeColor: siteConfig.colors.wineDark,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mahalakshmi-ethnic-wear.vercel.app"),
  title: "Mahalakshmi Ethnic Wear — Made for your moments",
  description:
    "Meet your Boutique Akka at Mahalakshmi Ethnic Wear in Telangana, India. Custom sarees, Maggam embroidery, kurta sets, kidswear and bulk orders, made for your moments.",
  openGraph: {
    title: "Mahalakshmi Ethnic Wear — Elegance Woven in Tradition",
    description:
      "Custom ethnic wear, thoughtful Maggam work and family styles from your Boutique Akka.",
    images: [{ url: "/assets/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  icons: {
    icon: [
      { url: "/assets/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/assets/apple-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ClothingStore"],
  name: siteConfig.brand.fullName,
  description:
    "Custom ethnic wear boutique in Telangana, India crafting custom sarees, Maggam hand embroidery, kurta sets, kidswear, and bulk celebration orders.",
  telephone: siteConfig.contact.whatsappDisplay,
  url: siteConfig.contact.instagramUrl,
  sameAs: [siteConfig.contact.instagramUrl],
  hasMap: siteConfig.contact.mapsUrl,
  address: {
    "@type": "PostalAddress",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative min-h-screen bg-[#FFFDF9] text-[#242020] antialiased">
        {/* Subtle silk fabric grain overlay */}
        <div
          className="silk-grain-overlay fixed inset-0 z-[70]"
          aria-hidden="true"
        />
        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
