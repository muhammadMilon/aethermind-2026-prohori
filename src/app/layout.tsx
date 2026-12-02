import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Bengali, Rubik } from "next/font/google";
import { PhoneFrame } from "@/components/PhoneFrame";
import "./globals.css";

// All three families are self-hosted by next/font at build time —
// the running app makes no requests to Google.
const rubik = Rubik({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-rubik", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-inter", display: "swap" });
const bangla = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "600"],
  variable: "--font-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prohori — scam shield for mobile money",
  description:
    "Prohori reads Banglish scam SMS and explains the verdict in Bangla. Static Round 1 frontend mockup — all data is mocked.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C3B38",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${rubik.variable} ${inter.variable} ${bangla.variable}`}>
      <body className="bg-paper-2 font-sans text-ink">
        <PhoneFrame>{children}</PhoneFrame>
      </body>
    </html>
  );
}
