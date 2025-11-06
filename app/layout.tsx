import type React from "react"
import type { Metadata } from "next"
import { Roboto } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Jacques Ehouo - Député-Maire du Plateau, Abidjan",
  description:
    "Site officiel de Jacques Ehouo, Député-Maire de la commune du Plateau, district d'Abidjan, Côte d'Ivoire",
  generator: "v0.app",
  keywords: ["Jacques Ehouo", "Député-Maire", "Plateau", "Abidjan", "Côte d'Ivoire", "Mairie du Plateau"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${roboto.variable} font-sans antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
