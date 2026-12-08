"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

export default function AboutPage() {
  const stats = [
    { value: "12,400+", label: "Teams Onboarded" },
    { value: "3.2M+", label: "Workflows Automated" },
    { value: "99.9%", label: "Uptime SLA" },
    { value: "40+", label: "Countries Served" },
  ]

  const team = [
    { name: "Sarah Chen", role: "CEO & Co-founder", bio: "Ex-Google Brain, Stanford AI PhD" },
    { name: "Marcus Webb", role: "CTO & Co-founder", bio: "Ex-OpenAI, distributed systems expert" },
    { name: "Priya Patel", role: "VP Product", bio: "Ex-Stripe, Notion, product leader" },
    { name: "James Okonkwo", role: "VP Engineering", bio: "Ex-Airbnb, scaling expert" },
  ]

  const values = [
    {
      title: "Ship Fast",
      desc: "Move from idea to production quickly with tight feedback loops and practical iteration.",
    },
    {
      title: "User Obsession",
      desc: "Build tools that remove friction and make everyday automation feel effortless.",
    },
    {
      title: "Radical Transparency",
      desc: "Share context openly across teams so everyone can make informed decisions.",
    },
    {
      title: "Diversity of Thought",
      desc: "Combine different backgrounds, disciplines, and perspectives to solve hard problems.",
    },
  ]

  return (
    <div className="space-y-20 py-12">
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            About Ink Orbit
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            We are building intelligent workflow automation and autonomous agents for modern teams.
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
          <h2 className="text-3xl font-bold tracking-tight text-center">Our Mission</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2} direction="up" distance={20}>
          <div className="mt-8 space-y-6 text-lg text-muted-foreground">
            <p>
              Modern software teams spend too much time gluing tools together and repeating manual operational tasks.
            </p>
            <p>
              Ink Orbit combines visual workflows, AI agents, and reliable execution so teams can automate complex processes in minutes.
            </p>
            <p className="font-medium text-foreground">
              Automation should empower people to focus on high-impact creative and engineering work.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Our Values</h2>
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
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Leadership Team</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Join Our Team</h2>
          <p className="mt-4 text-muted-foreground">
            Help shape the future of generative AI workflow automation.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/careers"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
            >
              View Open Roles
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-border rounded-md font-medium text-foreground hover:bg-muted transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}
