import { notFound } from "next/navigation"
import { getRequestConfig } from "next-intl/server"

export const locales = ["en", "uk"] as const
export const defaultLocale = "en" as const

export type Locale = (typeof locales)[number]

export default getRequestConfig(async ({ locale }) => {
  const resolvedLocale = locale as Locale
  if (!locales.includes(resolvedLocale)) notFound()

  return {
    locale: resolvedLocale,
    messages: (await import(`./messages/${resolvedLocale}.json`)).default,
  }
})