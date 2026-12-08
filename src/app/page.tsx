"use client"

import { useTheme } from "@/components/ui/theme-provider"
import InkOrbitHero from "@/components/ui/ink-orbit-hero"
import { useLanguage } from "@/components/language-provider"

export default function Home() {
  const { resolvedTheme } = useTheme()
  const { t } = useLanguage()

  return (
    <div className="w-full">
      <InkOrbitHero
        theme={(resolvedTheme as "light" | "dark" | "auto" | undefined) ?? "auto"}
        titleTop={t.hero.home.badge}
        titleAccent={[
          "Intelligent Automation",
          "Adaptive Workflows",
          "Autonomous Agents",
        ]}
        description={t.hero.home.description}
        primaryCta={t.hero.home.ctaPrimary}
        secondaryCta={t.hero.home.ctaSecondary}
        proof={{
          before: t.hero.home.trustedBy.split(" ")[0] + " " + t.hero.home.trustedBy.split(" ")[1],
          value: "12,400+",
          after: t.hero.home.trustedBy.split(" ").slice(2).join(" "),
        }}
      />
    </div>
  )
}
