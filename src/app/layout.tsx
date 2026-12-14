import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "One Piece Wiki",
  description: "Piratas de la Grand Line en una sola wiki.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pirata+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-papel text-tinta dark:bg-noche dark:text-espuma">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}