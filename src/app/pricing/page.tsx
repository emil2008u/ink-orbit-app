"use client"

import { Check, X, HelpCircle } from "lucide-react"
import { useState } from "react"

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: "Starter",
      description: "For individuals & small projects",
      price: { monthly: 0, yearly: 0 },
      features: [
        { name: "Up to 5 workflows", included: true },
        { name: "1,000 executions/month", included: true },
        { name: "50+ integrations", included: true },
        { name: "Visual workflow builder", included: true },
        { name: "Basic analytics", included: true },
        { name: "Community support", included: true },
        { name: "Team workspaces", included: false },
        { name: "Custom connectors", included: false },
        { name: "SSO & RBAC", included: false },
        { name: "Priority support", included: false },
        { name: "SLA guarantee", included: false },
        { name: "Dedicated success manager", included: false }
      ],
      cta: "Start Free",
      variant: "outline" as const,
      popular: false
    },
    {
      name: "Pro",
      description: "For growing teams",
      price: { monthly: 49, yearly: 39 },
      features: [
        { name: "Unlimited workflows", included: true },
        { name: "100,000 executions/month", included: true },
        { name: "200+ integrations", included: true },
        { name: "Visual workflow builder", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Email & chat support", included: true },
        { name: "Team workspaces (up to 10)", included: true },
        { name: "Custom connectors", included: true },
        { name: "SSO & RBAC", included: false },
        { name: "Priority support", included: true },
        { name: "SLA guarantee", included: false },
        { name: "Dedicated success manager", included: false }
      ],
      cta: "Start Free Trial",
      variant: "default" as const,
      popular: true
    },
    {
      name: "Enterprise",
      description: "For large organizations",
      price: { monthly: null, yearly: null },
      features: [
        { name: "Unlimited workflows", included: true },
        { name: "Unlimited executions", included: true },
        { name: "All integrations + custom", included: true },
        { name: "Visual workflow builder", included: true },
        { name: "Custom analytics & reporting", included: true },
        { name: "24/7 phone & Slack support", included: true },
        { name: "Unlimited team workspaces", included: true },
        { name: "Custom connectors", included: true },
        { name: "SSO & RBAC", included: true },
        { name: "Priority support", included: true },
        { name: "99.99% SLA guarantee", included: true },
        { name: "Dedicated success manager", included: true }
      ],
      cta: "Contact Sales",
      variant: "outline" as const,
      popular: false
    }
  ]

  const faqs = [
    { q: "What counts as an execution?", a: "Each time a workflow runs from start to finish counts as one execution. Retries and individual steps don't add to the count." },
    { q: "Can I change plans later?", a: "Yes, upgrade or downgrade anytime. Upgrades take effect immediately, downgrades at the end of your billing cycle." },
    { q: "Is there a free trial for Pro?", a: "Yes, 14-day full-featured trial. No credit card required. Cancel anytime during the trial." },
    { q: "What payment methods do you accept?", a: "Credit cards (Visa, Mastercard, Amex), wire transfer for annual Enterprise plans, and purchase orders for qualified customers." },
    { q: "Do you offer discounts for nonprofits/education?", a: "Yes! 50% off Pro for registered nonprofits and educational institutions. Contact sales with documentation." },
    { q: "What happens if I exceed my execution limit?", a: "Workflows continue running. We'll notify you at 80%, 90%, and 100%. Overage is $0.001/execution on Pro." }
  ]

  const enterprise = {
    title: "Need something custom?",
    description: "Volume discounts, custom contracts, on-premise deployment, dedicated infrastructure — we've got you covered."
  }

  return (
    <div className="space-y-20 py-12">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Simple, transparent <span className="text-primary">pricing</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          Start free. Scale as you grow. No hidden fees, no surprise bills.
        </p>
      </section>

      {/* Billing Toggle */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="flex items-center gap-4 p-1 bg-muted rounded-lg">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${!isYearly ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
            >
              Monthly
            </button>
            <div
              className="relative w-12 h-6 bg-muted-foreground/20 rounded-full cursor-pointer"
              onClick={() => setIsYearly(!isYearly)}
            >
              <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${isYearly ? "translate-x-6" : ""}`} />
            </div>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${isYearly ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
            >
              Yearly
            </button>
            <HelpCircle className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Yearly billing saves 20% — equivalent to 2 months free
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border border-border/40 bg-card p-8 transition-all ${
                plan.popular
                  ? "border-primary/50 shadow-lg shadow-primary/10 ring-1 ring-primary/20"
                  : "hover:border-border hover:shadow-md"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-semibold text-primary-foreground bg-primary rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-xl font-bold text-foreground">{plan.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6 h-20">
                {plan.price.monthly !== null ? (
                  <>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        ${isYearly ? plan.price.yearly : plan.price.monthly}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    {isYearly && plan.price.monthly !== 0 && plan.price.yearly !== null && (
                      <p className="mt-1 text-sm text-green-600 dark:text-green-400 font-medium">
                        Save ${(plan.price.monthly - plan.price.yearly) * 12} per year
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <span className="text-4xl font-bold text-foreground">Custom</span>
                    <p className="mt-1 text-sm text-muted-foreground">Contact for pricing</p>
                  </>
                )}
              </div>

              <ul className="space-y-3 mb-8" role="list">
                {plan.features.map((feature) => (
                  <li key={feature.name} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span className={`${feature.included ? "text-foreground" : "text-muted-foreground"} text-sm`}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                  plan.variant === "default"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border text-foreground hover:bg-muted"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Frequently asked questions</h2>
        <dl className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="border border-border/40 rounded-xl p-6 bg-card">
              <dt className="font-medium text-foreground flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                {faq.q}
              </dt>
              <dd className="mt-4 text-muted-foreground">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Enterprise CTA */}
      <section className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border/40 bg-card p-8 md:p-12">
          <h2 className="text-2xl font-bold text-foreground">{enterprise.title}</h2>
          <p className="mt-4 text-muted-foreground">{enterprise.description}</p>
          <button className="mt-8 px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors">
            Contact Enterprise Sales
          </button>
        </div>
      </section>
    </div>
  )
}