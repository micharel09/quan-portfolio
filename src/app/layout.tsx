import type { Metadata } from "next";
import { SiteProvider } from "@/components/site-provider";
import { homeCopy, siteUrl } from "@/lib/site-metadata";
import { Manrope } from "next/font/google";
import "./globals.css";

const sans = Manrope({ variable: "--font-sans", subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  ...homeCopy,
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/tran-minh-quan-circle.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/tran-minh-quan-circle-32.png", sizes: "32x32", type: "image/png" },
      { url: "/tran-minh-quan-circle-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/tran-minh-quan-circle-180.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    ...homeCopy,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    ...homeCopy,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body><noscript><style>{`.route-curtain { display: none !important; }`}</style></noscript><SiteProvider>{children}</SiteProvider></body>
    </html>
  );
}
