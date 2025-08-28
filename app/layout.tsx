import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { StarknetProvider } from "@/components/starknet-provider"
import "./globals.css"

export const metadata: Metadata = {
  title: "Spark PP - StarkNet Payment Processor",
  description: "Modern web management dashboard for StarkNet-based utility payments"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <StarknetProvider>{children}</StarknetProvider>
      </body>
    </html>
  )
}
