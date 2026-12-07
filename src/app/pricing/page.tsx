"use client"

import { Check, X, HelpCircle } from "lucide-react"
import { useState } from "react"
import { useTranslations } from "next-intl"

export default function PricingPage() {
  const t = useTranslations("pricing")
  const tHero = useTranslations("hero.pricing")
  const tCommon = useTranslations("common")
  const [isYearly, setIsYearly] = useState(false)

  const plans = t.raw("plans") as unknown as Array<{
    name: string
    description: string
    price: { monthly: number | null; yearly: number | null }
    features: Array<{ name: string; included: boolean }>
    cta: string
    variant: "default" | "outline"
    popular: boolean
  }>

  const faqs = t.raw("faqs") as unknown as Array<{ q: string; a: string }>

  const enterprise = t.raw("enterprise") as unknown as {
    title: string
    description: string
  }

  return (
    <div className="space-y-20 py-12">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {tHero("title")}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          {tHero("description")}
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
          {tHero("billingToggle")}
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
                    {tCommon("mostPopular")}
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
                      <span className="text-muted-foreground">{tCommon("perMonth")}</span>
                    </div>
                    {isYearly && plan.price.monthly !== 0 && plan.price.yearly !== null && (
                      <p className="mt-1 text-sm text-green-600 dark:text-green-400 font-medium">
                        {tCommon("savePerYear").replace("${amount}", String((plan.price.monthly - plan.price.yearly) * 12))}
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <span className="text-4xl font-bold text-foreground">{tCommon("custom")}</span>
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
                    <span className={`text-sm ${feature.included ? "text-foreground" : "text-muted-foreground"}`}>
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
            {tCommon("contactEnterpriseSales")}
          </button>
        </div>
      </section>
    </div>
  )
}