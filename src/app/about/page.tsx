"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

export default function AboutPage() {
  const t = useTranslations("about")
  const tHero = useTranslations("hero.about")
  const tCommon = useTranslations("common")

  const stats = [
    { value: "12,400+", label: t("stats.teamsOnboarded") },
    { value: "3.2M+", label: t("stats.workflowsAutomated") },
    { value: "99.9%", label: t("stats.uptimeSLA") },
    { value: "40+", label: t("stats.countriesServed") },
  ]

  const team = [
    { name: "Sarah Chen", role: "CEO & Co-founder", bio: "Ex-Google Brain, Stanford AI PhD" },
    { name: "Marcus Webb", role: "CTO & Co-founder", bio: "Ex-OpenAI, distributed systems expert" },
    { name: "Priya Patel", role: "VP Product", bio: "Ex-Stripe, Notion, product leader" },
    { name: "James Okonkwo", role: "VP Engineering", bio: "Ex-Airbnb, scaling expert" },
  ]

  const values = [
    { title: t("values.shipFast.title"), desc: t("values.shipFast.desc") },
    { title: t("values.userObsession.title"), desc: t("values.userObsession.desc") },
    { title: t("values.radicalTransparency.title"), desc: t("values.radicalTransparency.desc") },
    { title: t("values.diversityOfThought.title"), desc: t("values.diversityOfThought.desc") },
  ]

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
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

      {/* Stats */}
      <section className="border-y border-border/40 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1} direction="up" distance={20}>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-center">{t("mission.title")}</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2} direction="up" distance={20}>
          <div className="mt-8 space-y-6 text-lg text-muted-foreground">
            <p>{t("mission.p1")}</p>
            <p>{t("mission.p2")}</p>
            <p className="font-medium text-foreground">{t("mission.p3")}</p>
          </div>
        </ScrollReveal>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">{t("values.title")}</h2>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <ScrollReveal key={value.title} delay={index * 0.1} direction="up" distance={20}>
              <div
                className="p-6 rounded-xl border border-border/40 bg-card hover:border-border hover:shadow-lg transition-all"
              >
                <h3 className="font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">{t("team.title")}</h2>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <ScrollReveal key={member.name} delay={index * 0.1} direction="up" distance={20}>
              <div className="text-center p-6 rounded-xl border border-border/40 bg-card">
                <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary font-medium">{member.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={20}>
          <h2 className="text-3xl font-bold tracking-tight">{t("cta.title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("cta.description")}</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/careers"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
            >
              {tCommon("viewOpenRoles")}
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-border rounded-md font-medium text-foreground hover:bg-muted transition-colors"
            >
              {tCommon("getInTouch")}
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}