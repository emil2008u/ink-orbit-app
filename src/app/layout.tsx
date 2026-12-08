import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ui/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import { Navbar } from "@/components/ui/navbar"
import { Footer } from "@/components/ui/footer"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Ink Orbit — Generative AI Workflow Automation",
  description:
    "Build faster with intelligent automation, adaptive workflows, and autonomous agents. The generative AI platform for modern teams.",
  keywords: [
    "AI",
    "automation",
    "workflow",
    "generative AI",
    "productivity",
    "machine learning",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider defaultTheme="system" attribute="class">
          <LanguageProvider>
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1 pt-16">{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
