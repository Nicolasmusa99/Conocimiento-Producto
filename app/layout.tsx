import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Desky PM OS",
  description: "Product Manager Operating System for Desky",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
