import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  variable: "--font-avenir",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "predictmax.ai — AI Prediction Market Intelligence",
  description:
    "Democratizing prediction markets with institutional-grade analysis. Real-time data from Kalshi and Polymarket, AI-powered recommendations, and cross-platform arbitrage detection.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "predictmax.ai — AI Prediction Market Intelligence",
    siteName: "predictmax.ai",
    url: "https://predictmax.ai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={nunitoSans.variable}>{children}</body>
    </html>
  );
}
