import type React from "react"
import type { Metadata, Viewport } from "next"
import { Poppins, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Cartas Neguá | Un juego para hablar en serio",
  description:
    "Un mazo de cartas para encender conversaciones profundas, mirarnos con otros ojos y entender que todos somos fueguitos. Creado por CASACUSIA.",
  keywords: [
    "cartas neguá",
    "juego de cartas",
    "conversaciones",
    "empatía",
    "CASACUSIA",
    "hipoacusia",
    "accesibilidad",
    "juego familiar",
  ],
  authors: [{ name: "CASACUSIA" }],
  openGraph: {
    title: "Cartas Neguá | Un juego para hablar en serio jugando",
    description: "Un mazo de cartas para encender conversaciones profundas y entender que todos somos fueguitos.",
    url: "https://cartas.casacusia.org",
    siteName: "Cartas Neguá",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cartas Neguá | Un juego para hablar en serio jugando",
    description: "Un mazo de cartas para encender conversaciones profundas y entender que todos somos fueguitos.",
  },
  generator: 'v0.app',
    metadataBase: new URL("https://cartas.casacusia.org"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },

}

export const viewport: Viewport = {
  themeColor: "#F68A3C",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
