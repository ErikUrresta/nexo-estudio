import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cabinet = Plus_Jakarta_Sans({
  variable: "--font-cabinet",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "nexo estudio | Web profesional para tu negocio — 490 € + IVA",
  description:
    "¿Tu negocio no sale en Google? Te hacemos la web, las fotos y todo lo que necesitas para que te encuentren. 490 € + IVA. Lista en 10 días. Sin permanencia.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${cabinet.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
