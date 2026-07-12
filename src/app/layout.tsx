import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { SkipLink } from "@/components/layout/SkipLink";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteDescription =
  "P&M Studios is a Slovak digital agency building premium websites, digital systems, and automation for ambitious businesses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pmstudios.sk"),
  title: {
    default: "P&M Studios — Digital Agency",
    template: "%s | P&M Studios",
  },
  description: siteDescription,
  keywords: [
    "P&M Studios",
    "digital agency Slovakia",
    "web design",
    "web development",
    "business automation",
    "reservation systems",
  ],
  authors: [{ name: "P&M Studios" }],
  openGraph: {
    title: "P&M Studios — Digital Agency",
    description: siteDescription,
    url: "https://pmstudios.sk",
    siteName: "P&M Studios",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "P&M Studios — Digital Agency",
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LocaleProvider>
          <SmoothScroll>
            <SkipLink />
            <Nav />
            <main id="main-content">{children}</main>
            <Footer />
          </SmoothScroll>
        </LocaleProvider>
      </body>
    </html>
  );
}
