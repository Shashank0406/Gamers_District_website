import type { Metadata } from "next";
import { Orbitron, Outfit } from "next/font/google";
import { BRAND, SEO } from "@/lib/constants";
import "./globals.css";

const display = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: SEO.title,
  description: SEO.description,
  keywords: [
    "Gamers District",
    "gaming café Hyderabad",
    "Kokapet gaming",
    "PC gaming café",
    "PlayStation lounge",
    "racing simulator Hyderabad",
  ],
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: BRAND.domain,
    siteName: BRAND.name,
    images: [{ url: SEO.ogImage, width: 1920, height: 1280, alt: BRAND.name }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
    images: [SEO.ogImage],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gd-black text-gd-ice">
        {children}
      </body>
    </html>
  );
}
