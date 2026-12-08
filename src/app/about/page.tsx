"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { useLanguage } from "@/components/language-provider"

export default function AboutPage() {
  const { t } = useLanguage()

  const stats = [
    { value: "12,400+", label: t.about.stats.teamsOnboarded },
    { value: "3.2M+", label: t.about.stats.workflowsAutomated },
    { value: "99.9%", label: t.about.stats.uptimeSLA },
    { value: "40+", label: t.about.stats.countriesServed },
  ]

  const team = t.about.team.members

  const values = [
    {
      title: t.about.values.shipFast.title,
      desc: t.about.values.shipFast.desc,
    },
    {
      title: t.about.values.userObsession.title,
      desc: t.about.values.userObsession.desc,
    },
    {
      title: t.about.values.radicalTransparency.title,
      desc: t.about.values.radicalTransparency.desc,
    },
    {
      title: t.about.values.diversityOfThought.title,
      desc: t.about.values.diversityOfThought.desc,
    },
  ]

  return (
    <div className="space-y-20 py-12">
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {t.hero.about.title}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.hero.about.description}
          </p>
        </ScrollReveal>
      </section>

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

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-center">{t.about.mission.title}</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2} direction="up" distance={20}>
          <div className="mt-8 space-y-6 text-lg text-muted-foreground">
            <p>{t.about.mission.p1}</p>
            <p>{t.about.mission.p2}</p>
            <p className="font-medium text-foreground">{t.about.mission.p3}</p>
          </div>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">{t.about.values.title}</h2>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <ScrollReveal key={value.title} delay={index * 0.1} direction="up" distance={20}>
              <div className="p-6 rounded-xl border border-border/40 bg-card hover:border-border hover:shadow-lg transition-all">
                <h3 className="font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">{t.about.team.title}</h2>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <ScrollReveal key={member.name} delay={index * 0.1} direction="up" distance={20}>
              <div className="text-center p-6 rounded-xl border border-border/40 bg-card">
                <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {member.name.split(" ").map((n) => n[0]).join("")}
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

      <section className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={20}>
          <h2 className="text-3xl font-bold tracking-tight">{t.about.cta.title}</h2>
          <p className="mt-4 text-muted-foreground">
            {t.about.cta.description}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/careers"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
            >
              {t.common.viewOpenRoles}
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-border rounded-md font-medium text-foreground hover:bg-muted transition-colors"
            >
              {t.common.getInTouch}
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}