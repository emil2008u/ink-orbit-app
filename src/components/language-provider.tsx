"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import enMessages from "@/messages/en.json"
import ukMessages from "@/messages/uk.json"

type Locale = "en" | "uk"

type Messages = typeof enMessages

interface LanguageContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Messages
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const messages: Record<Locale, Messages> = {
  en: enMessages,
  uk: ukMessages,
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")
  const [mounted, setMounted] = useState(false)

  // Initialize from localStorage on client side
  useEffect(() => {
    const stored = localStorage.getItem("ink-orbit-locale") as Locale | null
    if (stored && (stored === "en" || stored === "uk")) {
      setLocaleState(stored)
    }
    setMounted(true)
  }, [])

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem("ink-orbit-locale", newLocale)
    // Update HTML lang attribute for accessibility
    document.documentElement.lang = newLocale
  }

  // Provide fallback messages before hydration to avoid mismatch
  const currentMessages = mounted ? messages[locale] : enMessages

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: currentMessages }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}