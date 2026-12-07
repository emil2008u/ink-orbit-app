"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { Globe, ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { clsx } from "clsx"

const locales = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська" },
] as const

type Locale = (typeof locales)[number]["code"]

export function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const t = useTranslations("language.switcher")
  const [isOpen, setIsOpen] = useState(false)
  const [currentLocale, setCurrentLocale] = useState<Locale>("en")
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Determine current locale from pathname
  useEffect(() => {
    const segments = pathname.split("/").filter(Boolean)
    const localeSegment = segments[0]
    if (locales.some((l) => l.code === localeSegment)) {
      setCurrentLocale(localeSegment as Locale)
    } else {
      setCurrentLocale("en")
    }
  }, [pathname])

  const switchLocale = (locale: Locale) => {
    const segments = pathname.split("/").filter(Boolean)
    const currentLocaleSegment = segments[0]
    const hasLocale = locales.some((l) => l.code === currentLocaleSegment)

    let newPathname: string
    if (hasLocale) {
      newPathname = "/" + locale + "/" + segments.slice(1).join("/")
    } else {
      newPathname = "/" + locale + pathname
    }

    const search = searchParams.toString()
    router.push(`${newPathname}${search ? `?${search}` : ""}`)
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

  const currentLocaleData = locales.find((l) => l.code === currentLocale) || locales[0]

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
        aria-label={t("label")}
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
          aria-label={t("label")}
        >
          {locales.map((locale) => (
            <li key={locale.code}>
              <button
                onClick={() => switchLocale(locale.code)}
                className={clsx(
                  "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  "focus:outline-none focus:bg-accent focus:text-accent-foreground",
                  currentLocale === locale.code && "bg-accent text-accent-foreground font-medium"
                )}
                role="option"
                aria-selected={currentLocale === locale.code}
              >
                <span>{locale.nativeName}</span>
                {currentLocale === locale.code && (
                  <svg className="w-4 h-4 ml-auto text-primary" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}