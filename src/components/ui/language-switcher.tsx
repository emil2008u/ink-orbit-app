"use client"

import { Globe, ChevronDown, Check } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { clsx } from "clsx"
import { useLanguage } from "@/components/language-provider"

const locales = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська" },
] as const

type Locale = (typeof locales)[number]["code"]

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const currentLocaleData = locales.find((l) => l.code === locale) || locales[0]

  const switchLocale = (newLocale: Locale) => {
    setLocale(newLocale)
    setIsOpen(false)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
        aria-label={t.language.switcher.label}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <Globe className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">{currentLocaleData.nativeName}</span>
        <ChevronDown className={clsx("w-4 h-4 transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
      </button>

      {isOpen && (
        <ul
          className="absolute right-0 top-full z-50 mt-1.5 min-w-[140px] rounded-md border border-border bg-popover p-1 shadow-lg animate-in fade-in-0 zoom-in-95 duration-150"
          role="listbox"
          aria-label={t.language.switcher.label}
        >
          {locales.map((l) => (
            <li key={l.code}>
              <button
                onClick={() => switchLocale(l.code)}
                className={clsx(
                  "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  "focus:outline-none focus:bg-accent focus:text-accent-foreground",
                  locale === l.code && "bg-accent text-accent-foreground font-medium"
                )}
                role="option"
                aria-selected={locale === l.code}
              >
                <span>{l.nativeName}</span>
                {locale === l.code && (
                  <Check className="w-4 h-4 ml-auto text-primary" aria-hidden="true" />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}