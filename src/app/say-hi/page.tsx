'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { motion, AnimatePresence } from 'framer-motion'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().min(1, 'Please select a budget range'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type FormValues = z.infer<typeof schema>

const services = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'CMS Solutions',
  'E-commerce',
  'ERP / Enterprise Software',
  'Other',
]

const budgets = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
  'Not sure yet',
]

export default function SayHiPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true)
    // Replace this with your actual form handler:
    // - Resend / SendGrid for email
    // - HubSpot / Salesforce for CRM
    // - Or a Next.js API route at /api/contact
    await new Promise((r) => setTimeout(r, 1200)) // simulate network
    console.log('Form submission:', data)
    setSubmitted(true)
    setSubmitting(false)
    reset()
  }

  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-20 border-b border-brand-border grid-bg" aria-label="Contact header">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(200,169,110,0.05) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="section-container">
          <AnimateIn>
            <nav className="flex items-center gap-2 font-mono text-xs text-brand-muted mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-brand-accent transition-colors">Home</Link>
              <span>/</span>
              <span className="text-brand-accent">Say Hi</span>
            </nav>
            <h1 className="text-display text-6xl md:text-8xl text-brand-light mb-6">
              SAY<br /><span className="text-brand-accent">HI.</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-xl leading-relaxed">
              Tell us about your project. We'll get back to you within one business day.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Contact section */}
      <section className="section-py" aria-label="Contact form and info">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

            {/* Info sidebar */}
            <AnimateIn direction="left" className="lg:col-span-1">
              <div className="space-y-10 lg:sticky lg:top-28">
                <div>
                  <span className="tag mb-4 block">Get in touch</span>
                  <h2 className="text-display text-4xl text-brand-light mb-6">
                    LET'S BUILD<br />
                    <span className="text-brand-accent">TOGETHER</span>
                  </h2>
                  <p className="text-brand-muted text-sm leading-relaxed">
                    Whether you're starting from scratch or looking to level up an existing product, we'd love to hear from you.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      label: 'Email',
                      value: 'hello@deltax.solutions',
                      href: 'mailto:hello@deltax.solutions',
                    },
                    {
                      label: 'Location',
                      value: 'Minnesota, USA',
                      href: null,
                    },
                    {
                      label: 'Hours',
                      value: 'Mon–Fri, 8AM–5PM CT',
                      href: null,
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="font-mono text-xs text-brand-accent tracking-widest mb-1">{item.label.toUpperCase()}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-brand-light text-sm hover:text-brand-accent transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-brand-light text-sm">{item.value}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-brand-border">
                  <p className="font-mono text-xs text-brand-muted tracking-widest mb-4">RESPONSE TIME</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
                    <span className="text-brand-light text-sm">Within 1 business day</span>
                  </div>
                </div>
              </div>
            </AnimateIn>

            {/* Form */}
            <AnimateIn direction="right" className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="card flex flex-col items-center justify-center text-center py-20"
                    role="alert"
                    aria-live="polite"
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-brand-accent flex items-center justify-center mb-6">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                        <path d="M5 14l7 7L23 7" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="text-display text-4xl text-brand-light mb-4">MESSAGE SENT!</h3>
                    <p className="text-brand-muted mb-8 max-w-sm">
                      Thanks for reaching out. We'll review your project details and get back to you within one business day.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-outline"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                    noValidate
                    aria-label="Contact form"
                  >
                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="font-mono text-xs text-brand-accent tracking-widest block mb-2">
                          NAME *
                        </label>
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          {...register('name')}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          className={`w-full bg-brand-card border rounded-sm px-4 py-3.5 text-brand-light text-sm font-body placeholder-brand-muted/40 focus:outline-none focus:border-brand-accent transition-colors ${
                            errors.name ? 'border-red-500/60' : 'border-brand-border'
                          }`}
                          placeholder="John Smith"
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-1.5 text-red-400 text-xs font-mono" role="alert">{errors.name.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="font-mono text-xs text-brand-accent tracking-widest block mb-2">
                          EMAIL *
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          {...register('email')}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={`w-full bg-brand-card border rounded-sm px-4 py-3.5 text-brand-light text-sm font-body placeholder-brand-muted/40 focus:outline-none focus:border-brand-accent transition-colors ${
                            errors.email ? 'border-red-500/60' : 'border-brand-border'
                          }`}
                          placeholder="john@company.com"
                        />
                        {errors.email && (
                          <p id="email-error" className="mt-1.5 text-red-400 text-xs font-mono" role="alert">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label htmlFor="company" className="font-mono text-xs text-brand-accent tracking-widest block mb-2">
                        COMPANY <span className="text-brand-muted">(optional)</span>
                      </label>
                      <input
                        id="company"
                        type="text"
                        autoComplete="organization"
                        {...register('company')}
                        className="w-full bg-brand-card border border-brand-border rounded-sm px-4 py-3.5 text-brand-light text-sm font-body placeholder-brand-muted/40 focus:outline-none focus:border-brand-accent transition-colors"
                        placeholder="Acme Corp"
                      />
                    </div>

                    {/* Service + Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="service" className="font-mono text-xs text-brand-accent tracking-widest block mb-2">
                          SERVICE NEEDED *
                        </label>
                        <select
                          id="service"
                          {...register('service')}
                          aria-invalid={!!errors.service}
                          aria-describedby={errors.service ? 'service-error' : undefined}
                          className={`w-full bg-brand-card border rounded-sm px-4 py-3.5 text-brand-light text-sm font-body focus:outline-none focus:border-brand-accent transition-colors appearance-none cursor-pointer ${
                            errors.service ? 'border-red-500/60' : 'border-brand-border'
                          }`}
                        >
                          <option value="" className="bg-brand-card">Select a service...</option>
                          {services.map((s) => (
                            <option key={s} value={s} className="bg-brand-card">{s}</option>
                          ))}
                        </select>
                        {errors.service && (
                          <p id="service-error" className="mt-1.5 text-red-400 text-xs font-mono" role="alert">{errors.service.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="budget" className="font-mono text-xs text-brand-accent tracking-widest block mb-2">
                          BUDGET RANGE *
                        </label>
                        <select
                          id="budget"
                          {...register('budget')}
                          aria-invalid={!!errors.budget}
                          aria-describedby={errors.budget ? 'budget-error' : undefined}
                          className={`w-full bg-brand-card border rounded-sm px-4 py-3.5 text-brand-light text-sm font-body focus:outline-none focus:border-brand-accent transition-colors appearance-none cursor-pointer ${
                            errors.budget ? 'border-red-500/60' : 'border-brand-border'
                          }`}
                        >
                          <option value="" className="bg-brand-card">Select a range...</option>
                          {budgets.map((b) => (
                            <option key={b} value={b} className="bg-brand-card">{b}</option>
                          ))}
                        </select>
                        {errors.budget && (
                          <p id="budget-error" className="mt-1.5 text-red-400 text-xs font-mono" role="alert">{errors.budget.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="font-mono text-xs text-brand-accent tracking-widest block mb-2">
                        TELL US ABOUT YOUR PROJECT *
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        {...register('message')}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`w-full bg-brand-card border rounded-sm px-4 py-3.5 text-brand-light text-sm font-body placeholder-brand-muted/40 focus:outline-none focus:border-brand-accent transition-colors resize-none ${
                          errors.message ? 'border-red-500/60' : 'border-brand-border'
                        }`}
                        placeholder="Describe your project, goals, timeline, and any specific requirements..."
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-red-400 text-xs font-mono" role="alert">{errors.message.message}</p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full justify-center py-4 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                      aria-busy={submitting}
                    >
                      {submitting ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </>
                      )}
                    </button>

                    <p className="text-brand-muted text-xs text-center font-mono">
                      We typically respond within 1 business day. No spam, ever.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  )
}
