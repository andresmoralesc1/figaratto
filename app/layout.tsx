import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Figaratto · Pastelería de Autor & Baño María en Cali",
  description:
    "Cheesecakes horneados al baño maría con coulis lento y brookies melcochudos de cacao colombiano al 70%. Obrador artesanal en Santiago de Cali.",
  openGraph: {
    title: "Figaratto · Pastelería de Autor & Baño María en Cali",
    description:
      "Cheesecakes horneados al baño maría con coulis lento y brookies melcochudos de cacao colombiano al 70%. Obrador artesanal en Santiago de Cali.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={cn(plusJakarta.variable, playfair.variable, ibmPlexMono.variable)}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
