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
  title: "nexo estudio | Web profesional, fotos y gestión de clientes para tu negocio — 490 €",
  description:
    "Pack de inicio para negocios: web profesional, fotos, gestión de clientes, WhatsApp, Google Business y dominio. Todo listo en 10 días por 490 € + IVA. Sin permanencia.",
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
