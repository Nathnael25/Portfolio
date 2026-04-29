import type { Metadata } from "next";
import { Space_Grotesk, Cormorant_Garamond } from "next/font/google";

import "./globals.css";
import "./portfolio/portfolio.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nathnael Solomon Kebede | Full Stack Developer",
  description:
    "Portfolio site for Nathnael Solomon Kebede, a full stack developer building product-focused web platforms and integrated business systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  );
}