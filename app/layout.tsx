import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ICBF - Bienestar Familiar",
  description:
    "Instituto Colombiano de Bienestar Familiar - Bienestar para las familias de Colombia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}