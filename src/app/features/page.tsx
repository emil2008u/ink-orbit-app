"use client"

import { Brain, Zap, Database, Shield, GitBranch, Globe, Users, Code } from "lucide-react"
import { useTranslations } from "next-intl"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

const iconMap = {
  Brain,
  Zap,
  Database,
  Shield,
  GitBranch,
  Globe,
  Users,
  Code,
} as const

export default function FeaturesPage() {
  const t = useTranslations("features")
  const tHero = useTranslations("hero.features")
  const tCommon = useTranslations("common")

  const features = t.raw("list") as unknown as Array<{
    icon: keyof typeof iconMap
    title: string
    description: string
    details: string[]
  }>

  const integrations = t.raw("integrations") as unknown as {
    title: string
    description: string
    viewAll: string
    list: Array<{ name: string; category: string }>
  }

  const developers = t.raw("developers") as unknown as {
    title: string
    description: string
    readDocs: string
    viewGitHub: string
  }

  return (
    <div className="space-y-20 py-12">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {tHero("title")}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            {tHero("description")}
          </p>
        </ScrollReveal>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon]
            return (
              <ScrollReveal key={feature.title} delay={index * 0.1} direction="up" distance={20}>
                <div className="p-6 rounded-2xl border border-border/40 bg-card hover:border-border hover:shadow-lg transition-all">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-3 text-muted-foreground">{feature.description}</p>
                  <ul className="mt-4 space-y-2" role="list">
                    {feature.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </section>

      {/* Integrations */}
      <section className="border-y border-border/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">{integrations.title}</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{integrations.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {integrations.list.map((integration) => (
              <div
                key={integration.name}
                className="p-4 rounded-xl border border-border/40 bg-card hover:border-border hover:shadow-md transition-all"
              >
                <div className="font-medium text-foreground">{integration.name}</div>
                <div className="text-sm text-muted-foreground">{integration.category}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href="/integrations" className="text-primary font-medium hover:underline flex items-center justify-center gap-2 mx-auto">
              {integrations.viewAll}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Developers */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight">{developers.title}</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2} direction="up" distance={20}>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">{developers.description}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.3} direction="up" distance={20}>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="/docs"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
            >
              {developers.readDocs}
            </a>
            <a
              href="/github"
              className="px-6 py-3 border border-border rounded-md font-medium text-foreground hover:bg-muted transition-colors"
            >
              {developers.viewGitHub}
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}