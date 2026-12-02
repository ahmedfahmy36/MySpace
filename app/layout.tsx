import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#06080f",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://my-space-portfolio-ahmedfahmy.vercel.app"),
  title: "Ahmed Fahmy — Full-Stack Web Developer",
  description:
    "Full-Stack Web Developer building complete web applications across Next.js, React, Node.js, MongoDB, and custom headless Shopify Hydrogen storefronts.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-dark-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/icon.png",
  },
  openGraph: {
    type: "website",
    url: "https://my-space-portfolio-ahmedfahmy.vercel.app",
    siteName: "Ahmed Fahmy",
    title: "Ahmed Fahmy — Full-Stack Web Developer",
    description:
      "Interactive Solar System portfolio — Full-Stack Web Developer specializing in Next.js, React, Node.js, MongoDB, and custom headless Shopify Hydrogen storefronts.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ahmed Fahmy — Full-Stack Web Developer Interactive Solar System Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Fahmy — Full-Stack Web Developer",
    description:
      "Interactive Solar System portfolio — Full-Stack Web Developer specializing in Next.js, React, Node.js, MongoDB, and Shopify Hydrogen.",
    images: ["/og-image.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary/25 selection:text-primary">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
