import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: "variable",
  display: "block",
});

export const metadata: Metadata = {
  title: "Swaniki | Products, Websites & Automation",
  description:
    "Swaniki builds practical digital products, websites, and automation systems for growing businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sora.variable} data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        <div className="site-main">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
