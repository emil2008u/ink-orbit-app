"use client"

import { useTheme } from "@/components/ui/theme-provider"
import InkOrbitHero from "@/components/ui/ink-orbit-hero"

export default function Home() {
  const { resolvedTheme } = useTheme()

  return (
    <div className="w-full">
      <InkOrbitHero
        theme={(resolvedTheme as "light" | "dark" | "auto" | undefined) ?? "auto"}
        titleTop="Build Faster With"
        titleAccent={[
          "Intelligent Automation",
          "Adaptive Workflows",
          "Autonomous Agents",
        ]}
        description="Orchestrate AI agents, automate complex workflows, and ship faster with a generative 3D canvas."
        primaryCta="Get Started"
        secondaryCta="Watch Demo"
        proof={{
          before: "Trusted by",
          value: "12,400+",
          after: "teams worldwide",
        }}
      />
    </div>
  )
}
