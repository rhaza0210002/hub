import type { Metadata } from "next";
import "./globals.css";

const titre = "Mallaury, développeuse web fullstack";
const description =
  "Des outils pensés pour les cerveaux TDAH, accessibles et sans pression.";

// L'image d'aperçu vient de app/opengraph-image.png
export const metadata: Metadata = {
  metadataBase: new URL("https://mallaury-portfolio.pages.dev"),
  title: titre,
  description,
  openGraph: {
    title: titre,
    description,
    url: "/",
    siteName: titre,
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
