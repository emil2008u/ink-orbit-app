"use client"

import { Mail, MapPin, Clock, Loader2 } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    type: "general",
  })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    await new Promise(resolve => setTimeout(resolve, 1500))
    setStatus("success")
    setFormData({ name: "", email: "", company: "", message: "", type: "general" })
    setTimeout(() => setStatus("idle"), 3000)
  }

  const contacts = [
    { title: "Email", value: "hello@inkorbit.dev", href: "mailto:hello@inkorbit.dev" },
    { title: "Office", value: "San Francisco, CA", href: "#" },
    { title: "Hours", value: "Mon–Fri, 9am–6pm PST", href: "#" }
  ]

  const quickLinks = [
    { label: "Schedule a demo", href: "/demo" },
    { label: "View documentation", href: "/docs" },
    { label: "Check system status", href: "/status" },
    { label: "Join our Discord", href: "/discord" },
    { label: "Follow on Twitter", href: "/twitter" }
  ]

  const formFields = {
    name: { label: "Name", placeholder: "Jane Doe" },
    email: { label: "Email", placeholder: "jane@company.com" },
    company: { label: "Company", placeholder: "Acme Inc." },
    type: {
      label: "Inquiry type",
      options: {
        general: "General inquiry",
        sales: "Sales / Enterprise",
        support: "Technical support",
        partnership: "Partnership",
        careers: "Careers",
        press: "Press / Media",
        other: "Other"
      }
    },
    message: { label: "Message", placeholder: "Tell us what you're working on, what you need help with, or just say hi..." }
  }

  const stats = [
    { title: "Response Time", description: "We typically respond within 24 hours on business days." },
    { title: "Visit Us", description: "SoMa, San Francisco. Ping us to schedule a visit." },
    { title: "Prefer Email?", description: "hello@inkorbit.dev — we read every single one." }
  ]

  return (
    <div className="space-y-20 py-12">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Let&apos;s start a <span className="text-primary">conversation</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          Have questions? Need a custom solution? Want to say hi? We read every message and typically respond within 24 hours.
        </p>
      </section>

      {/* Contact Info + Form */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="rounded-2xl border border-border/40 bg-card p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Get in touch</h2>
              <div className="space-y-6">
                {contacts.map((contact) => (
                  <a
                    key={contact.title}
                    href={contact.href}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                    target={contact.href.startsWith("mailto") ? "_blank" : undefined}
                    rel={contact.href.startsWith("mailto") ? "noopener noreferrer" : undefined}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {contact.title === "Email" && <Mail className="w-5 h-5 text-primary" aria-hidden="true" />}
                      {contact.title === "Office" && <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />}
                      {contact.title === "Hours" && <Clock className="w-5 h-5 text-primary" aria-hidden="true" />}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">{contact.title}</div>
                      <div className="text-foreground">{contact.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="rounded-2xl border border-border/40 bg-card p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Quick links</h2>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <span aria-hidden="true">→</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border/40 bg-card p-6 md:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Send us a message</h2>
              <p className="text-muted-foreground mb-8">We&apos;ll get back to you as soon as possible.</p>

              {status === "success" ? (
                <div className="rounded-xl bg-green-500/10 border border-green-500/20 p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-green-700 dark:text-green-300">Message sent!</h3>
                  <p className="mt-1 text-green-600 dark:text-green-400">Thanks for reaching out. We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        {formFields.name.label} <span className="text-primary" aria-hidden="true">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                        placeholder={formFields.name.placeholder}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        {formFields.email.label} <span className="text-primary" aria-hidden="true">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                        placeholder={formFields.email.placeholder}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                      {formFields.company.label}
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                      placeholder={formFields.company.placeholder}
                    />
                  </div>

                  <div>
                    <label htmlFor="type" className="block text-sm font-medium text-foreground mb-2">
                      {formFields.type.label}
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                    >
                      {Object.entries(formFields.type.options).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      {formFields.message.label} <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors resize-none"
                      placeholder={formFields.message.placeholder}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 justify-center"
                  >
                    {status === "submitting" && <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />}
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </button>

                  <p className="text-xs text-muted-foreground text-center sm:text-left">
                    By submitting, you agree to our <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a> and <a href="/terms" className="underline hover:text-foreground">Terms of Service</a>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Office Hours / Map placeholder */}
      <section className="border-y border-border/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {stats.map((stat, index) => (
              <div key={stat.title} className="text-center p-6 rounded-xl border border-border/40 bg-card">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                  {index === 0 && <Clock className="w-7 h-7 text-primary" aria-hidden="true" />}
                  {index === 1 && <MapPin className="w-7 h-7 text-primary" aria-hidden="true" />}
                  {index === 2 && <Mail className="w-7 h-7 text-primary" aria-hidden="true" />}
                </div>
                <h3 className="font-semibold text-foreground">{stat.title}</h3>
                <p className="mt-2 text-muted-foreground">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}