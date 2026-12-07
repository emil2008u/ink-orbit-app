"use client"

import { useTheme } from "@/components/ui/theme-provider"
import { useTranslations } from "next-intl"
import InkOrbitHero from "@/components/ui/ink-orbit-hero"

export default function Home() {
  const { resolvedTheme } = useTheme()
  const t = useTranslations("hero.home")

  return (
    <div className="w-full">
      <InkOrbitHero
        theme={resolvedTheme as "light" | "dark" | "auto" | undefined}
        titleTop={t("badge")}
        titleAccent={[
          "Intelligent Automation",
          "Adaptive Workflows",
          "Autonomous Agents"
        ]}
        description={t("description")}
        primaryCta={t("ctaPrimary")}
        secondaryCta={t("ctaSecondary")}
        proof={{ before: "Trusted by", value: "12,400+", after: "teams worldwide" }}
      />
    </div>
  )
}