"use client"

import { Brain, Zap, Database, Shield, GitBranch, Globe, Users, Code } from "lucide-react"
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

const features = [
  {
    icon: "Brain",
    title: "Generative Workflows",
    description: "Describe what you need in plain English. Our AI generates complete workflows with logic, conditions, and error handling.",
    details: ["Natural language to workflow", "Auto-generates branching logic", "Self-healing error recovery", "Version control built-in"]
  },
  {
    icon: "Zap",
    title: "Real-time Execution",
    description: "Watch your workflows run live with step-by-step visibility. Debug, pause, and replay any execution instantly.",
    details: ["Live execution dashboard", "Step-level debugging", "Instant replay & replay", "Performance analytics"]
  },
  {
    icon: "Database",
    title: "Universal Connectors",
    description: "Connect to 200+ tools out of the box. Databases, APIs, SaaS apps, custom endpoints — if it has an API, we connect.",
    details: ["200+ pre-built connectors", "Custom HTTP/SOAP/GraphQL", "OAuth & API key management", "Real-time sync"]
  },
  {
    icon: "Shield",
    title: "Enterprise Security",
    description: "SOC 2 Type II, GDPR, HIPAA compliant. Your data never trains our models. Full audit logs and role-based access.",
    details: ["SOC 2 Type II certified", "GDPR & HIPAA ready", "Data residency options", "SSO & RBAC"]
  },
  {
    icon: "GitBranch",
    title: "Visual Builder",
    description: "Drag-and-drop interface for complex logic. Loops, conditionals, parallel branches — all without writing code.",
    details: ["Drag-drop workflow canvas", "Nested loops & conditionals", "Parallel execution paths", "Reusable components"]
  },
  {
    icon: "Globe",
    title: "Global Edge Runtime",
    description: "Workflows execute at the edge in 35+ regions. Sub-100ms latency worldwide. Automatic failover and scaling.",
    details: ["35+ edge locations", "<100ms cold start", "Auto-scaling to zero", "Multi-region failover"]
  },
  {
    icon: "Users",
    title: "Team Collaboration",
    description: "Built for teams. Comments, approvals, shared workspaces, and change history. Everyone stays in sync.",
    details: ["Inline comments & reviews", "Approval workflows", "Shared workspaces", "Full audit trail"]
  },
  {
    icon: "Code",
    title: "Developer First",
    description: "TypeScript SDK, CLI, GitOps deployment, and full API. Extend with custom code when you need to.",
    details: ["TypeScript SDK & CLI", "GitOps deployment", "REST & GraphQL APIs", "Custom function runtime"]
  }
]

const integrations = {
  title: "Connects with your stack",
  description: "200+ integrations and counting. Don't see yours? Build a custom connector in minutes.",
  viewAll: "View all 200+ integrations",
  list: [
    { name: "Slack", category: "Communication" },
    { name: "Notion", category: "Knowledge" },
    { name: "Salesforce", category: "CRM" },
    { name: "PostgreSQL", category: "Database" },
    { name: "Stripe", category: "Payments" },
    { name: "GitHub", category: "Development" },
    { name: "Jira", category: "Project Mgmt" },
    { name: "Snowflake", category: "Warehouse" },
    { name: "HubSpot", category: "Marketing" },
    { name: "Linear", category: "Issues" },
    { name: "Google Sheets", category: "Spreadsheets" },
    { name: "AWS Lambda", category: "Compute" }
  ]
}

const developers = {
  title: "Built for developers, too",
  description: "When you need code, we get out of your way. Full TypeScript SDK, local development, GitOps deployment, and escape hatches everywhere.",
  readDocs: "Read the Docs",
  viewGitHub: "View on GitHub"
}

export default function FeaturesPage() {
  return (
    <div className="space-y-20 py-12">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal delay={0.1}>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Everything you need to <span className="text-primary">automate at scale</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            From simple automations to complex multi-system orchestrations. Ink Orbit gives you the building blocks to eliminate manual work forever.
          </p>
        </ScrollReveal>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap]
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