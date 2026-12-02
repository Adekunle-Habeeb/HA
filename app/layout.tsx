import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Amiri, Pinyon_Script } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const arabic = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-arabic",
});

const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-script",
});

const title = "Halimah & Muh’d Awwal · Waleematun Nikaah";
const description =
  "You are invited to the Waleematun Nikaah of Halimah and Muh’d Awwal, 12 December 2026, Bariga LCDA Hall.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-gate="closed"
      className={`${serif.variable} ${arabic.variable} ${script.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}