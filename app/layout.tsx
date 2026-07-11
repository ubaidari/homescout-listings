import type { Metadata } from "next";
import { Libre_Baskerville, Nunito_Sans } from "next/font/google";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display"
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "HomeScout | Curated Real Estate Listings",
  description:
    "Explore curated homes, condos, and apartments with HomeScout's real estate listing and inquiry demo."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${libreBaskerville.variable} ${nunitoSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
