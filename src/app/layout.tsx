import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ui/theme-provider"
import { Navbar } from "@/components/ui/navbar"
import { Footer } from "@/components/ui/footer"
import { NextIntlClientProvider } from "next-intl"
import { getMessages } from "next-intl/server"
import { notFound } from "next/navigation"
import { type Locale } from "@/i18n"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Ink Orbit — Generative AI Workflow Automation",
  description: "Build faster with intelligent automation, adaptive workflows, and autonomous agents. The generative AI platform for modern teams.",
  keywords: ["AI", "automation", "workflow", "generative AI", "productivity", "machine learning"],
}

async function getMessagesForLocale(locale: Locale) {
  try {
    return await getMessages({ locale })
  } catch {
    notFound()
  }
}

// Client component wrapper that uses NextIntlClientProvider
function ClientLayout({ children, messages, locale }: { children: React.ReactNode; messages: any; locale: Locale }) {
  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider defaultTheme="system" attribute="class">
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </div>
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: Locale }
}) {
  const resolvedLocale = params.locale
  const messages = await getMessagesForLocale(resolvedLocale)

  return (
    <html lang={resolvedLocale} suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ClientLayout messages={messages} locale={resolvedLocale}>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}