import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kunal Raut - Marriage Biodata",
  description:
    "Marriage biodata of Kunal Raut - Software Engineer from Mumbai. A family-oriented professional seeking a life partner.",
  keywords: ["marriage biodata", "Indian matrimony", "biodata", "Kunal Raut"],
  authors: [{ name: "Kunal Raut" }],
  openGraph: {
    title: "Kunal Raut - Marriage Biodata",
    description: "Marriage biodata of Kunal Raut - Software Engineer from Pune",
    type: "profile",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#6B2D3B",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
