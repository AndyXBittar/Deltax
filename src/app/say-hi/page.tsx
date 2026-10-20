// src/app/say-hi/page.tsx
'use client'

import { useState } from 'react'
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

const services = ['Web Development', 'Mobile App Development', 'UI/UX Design', 'CMS Solutions', 'E-commerce', 'ERP / Enterprise Software', 'Other']
const budgets = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000 – $100,000', '$100,000+', 'Not sure yet']

const field = (error: boolean) => ({
    width: '100%',
    background: 'var(--color-card)',
    border: `1px solid ${error ? '#ef4444' : 'var(--color-border)'}`,
    borderRadius: '10px',
    padding: '13px 16px',
    color: 'var(--color-text)',
    fontSize: '0.9375rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.15s',
    appearance: 'none' as const,
})

const label = {
    display: 'block',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.65rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase' as const,
    color: 'var(--color-muted)',
    marginBottom: '8px',
}

const err = {
    color: '#ef4444',
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    marginTop: '5px',
    display: 'block',
}

export default function SayHiPage() {
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [serverError, setServerError] = useState('')

    const { register, handleSubmit, formState: { errors }, reset } =
        useForm<FormValues>({ resolver: zodResolver(schema) })

    const onSubmit = async (data: FormValues) => {
        setSubmitting(true)
        setServerError('')
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            const json = await res.json()
            if (!res.ok || !json.success) {
                setServerError(json.message || 'Something went wrong. Please try again.')
                return
            }
            setSubmitted(true)
            reset()
        } catch {
            setServerError('Network error. Please check your connection and try again.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <>
            {/* ── HEADER ── */}
            <section
                className="topo-bg relative border-b"
                style={{
                    borderColor: 'var(--color-border)',
                    paddingTop: 'clamp(140px, 18vw, 220px)',
                    paddingBottom: 'clamp(4rem, 8vw, 7rem)',
                }}
            >
                <div className="section-container relative z-10">
                    <AnimateIn>
                        <span className="tag mb-6 block">Get in touch</span>
                        <h1
                            className="font-black mb-8 flex flex-wrap items-baseline gap-x-4"
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(2.75rem, 7vw, 6.5rem)',
                                lineHeight: 0.96,
                                letterSpacing: '-0.02em',
                                color: 'var(--color-text)',
                            }}
                        >
                            Say<br />
                            <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>Hi.</span>
                        </h1>
                        <p
                            className="text-base leading-relaxed"
                            style={{ color: 'var(--color-muted)', maxWidth: '440px' }}
                        >
                            Tell us about your project — we&apos;ll get back to you within one business day.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* ── FORM + INFO ── */}
            <section style={{ background: 'var(--color-bg)', padding: 'clamp(5rem, 10vw, 9rem) 0' }}>
                <div className="section-container">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24 items-start">

                        {/* Sidebar */}
                        <AnimateIn direction="left" style={{ position: 'sticky', top: '120px' }}>
                            <div className="flex flex-col gap-12">
                                <div>
                                    <h2
                                        className="font-bold mb-4"
                                        style={{
                                            fontFamily: 'var(--font-display)',
                                            fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                                            lineHeight: 1.15,
                                            color: 'var(--color-text)',
                                        }}
                                    >
                                        Let&apos;s build{' '}
                                        <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>together.</span>
                                    </h2>
                                    <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
                                        Whether you&apos;re starting from scratch or scaling an existing product, we&apos;d love to hear from you.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-6">
                                    {[
                                        { label: 'Email', value: 'Hello@deltax.solutions', href: 'mailto:Hello@deltax.solutions' },
                                        { label: 'Location', value: 'Minnesota, USA', href: null },
                                        { label: 'Hours', value: 'Mon–Fri  8AM–5PM CT', href: null },
                                    ].map((item) => (
                                        <div key={item.label}>
                                            <p
                                                style={{
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.63rem',
                                                    letterSpacing: '0.15em',
                                                    textTransform: 'uppercase',
                                                    color: 'var(--color-red)',
                                                    marginBottom: '5px',
                                                }}
                                            >
                                                {item.label}
                                            </p>
                                            {item.href ? (
                                                <a href={item.href} style={{ color: 'var(--color-text)', fontSize: '0.9rem', textDecoration: 'none' }}>
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p style={{ color: 'var(--color-text)', fontSize: '0.9rem', margin: 0 }}>{item.value}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
                                    <div className="flex items-center gap-2.5">
                                        <span
                                            style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                background: '#22c55e',
                                                display: 'inline-block',
                                                boxShadow: '0 0 0 3px rgba(34,197,94,0.2)',
                                            }}
                                        />
                                        <span style={{ color: 'var(--color-muted)', fontSize: '0.875rem' }}>
                                            Response within 1 business day
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </AnimateIn>

                        {/* Form — spans 2 cols */}
                        <AnimateIn direction="right" className="lg:col-span-2">
                            <AnimatePresence mode="wait">
                                {submitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.97 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center rounded-2xl"
                                        style={{
                                            background: 'var(--color-surface)',
                                            border: '1px solid var(--color-border)',
                                            padding: 'clamp(3rem, 6vw, 5rem)',
                                        }}
                                        role="alert"
                                        aria-live="polite"
                                    >
                                        <div
                                            className="flex items-center justify-center mx-auto mb-8 rounded-full"
                                            style={{
                                                width: '64px',
                                                height: '64px',
                                                border: '2px solid var(--color-red)',
                                            }}
                                        >
                                            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                                                <path
                                                    d="M4 13l6 6L22 5"
                                                    stroke="var(--color-red)"
                                                    strokeWidth="2.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <h3
                                            className="font-bold mb-3"
                                            style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--color-text)' }}
                                        >
                                            Message sent!
                                        </h3>
                                        <p className="mx-auto mb-10" style={{ color: 'var(--color-muted)', maxWidth: '340px' }}>
                                            Thanks for reaching out. We&apos;ll review your project and be in touch shortly.
                                        </p>
                                        <button onClick={() => setSubmitted(false)} className="btn-outline">
                                            Send another message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        onSubmit={handleSubmit(onSubmit)}
                                        noValidate
                                        className="flex flex-col gap-6"
                                    >
                                        {/* Name + Email */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="name" style={label}>Name *</label>
                                                <input
                                                    id="name"
                                                    type="text"
                                                    autoComplete="name"
                                                    {...register('name')}
                                                    placeholder="John Smith"
                                                    style={field(!!errors.name)}
                                                />
                                                {errors.name && <span style={err} role="alert">{errors.name.message}</span>}
                                            </div>
                                            <div>
                                                <label htmlFor="email" style={label}>Email *</label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    autoComplete="email"
                                                    {...register('email')}
                                                    placeholder="john@company.com"
                                                    style={field(!!errors.email)}
                                                />
                                                {errors.email && <span style={err} role="alert">{errors.email.message}</span>}
                                            </div>
                                        </div>

                                        {/* Company */}
                                        <div>
                                            <label htmlFor="company" style={label}>
                                                Company{' '}
                                                <span style={{ color: 'var(--color-muted)', textTransform: 'none', letterSpacing: 0, fontSize: '0.7rem' }}>
                                                    (optional)
                                                </span>
                                            </label>
                                            <input
                                                id="company"
                                                type="text"
                                                autoComplete="organization"
                                                {...register('company')}
                                                placeholder="Acme Corp"
                                                style={field(false)}
                                            />
                                        </div>

                                        {/* Service + Budget */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="service" style={label}>Service Needed *</label>
                                                <select id="service" {...register('service')} style={field(!!errors.service)}>
                                                    <option value="">Select a service...</option>
                                                    {services.map((s) => (
                                                        <option key={s} value={s}>{s}</option>
                                                    ))}
                                                </select>
                                                {errors.service && <span style={err} role="alert">{errors.service.message}</span>}
                                            </div>
                                            <div>
                                                <label htmlFor="budget" style={label}>Budget Range *</label>
                                                <select id="budget" {...register('budget')} style={field(!!errors.budget)}>
                                                    <option value="">Select a range...</option>
                                                    {budgets.map((b) => (
                                                        <option key={b} value={b}>{b}</option>
                                                    ))}
                                                </select>
                                                {errors.budget && <span style={err} role="alert">{errors.budget.message}</span>}
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label htmlFor="message" style={label}>About Your Project *</label>
                                            <textarea
                                                id="message"
                                                rows={6}
                                                {...register('message')}
                                                placeholder="Describe your project, goals, timeline, and any requirements..."
                                                style={{ ...field(!!errors.message), resize: 'none' }}
                                            />
                                            {errors.message && <span style={err} role="alert">{errors.message.message}</span>}
                                        </div>

                                        {/* Server error */}
                                        {serverError && (
                                            <div
                                                role="alert"
                                                className="rounded-lg"
                                                style={{
                                                    padding: '12px 16px',
                                                    background: 'rgba(239,68,68,0.08)',
                                                    border: '1px solid rgba(239,68,68,0.25)',
                                                    color: '#ef4444',
                                                    fontSize: '0.875rem',
                                                }}
                                            >
                                                {serverError}
                                            </div>
                                        )}

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="btn-primary justify-center"
                                            style={{
                                                padding: '1rem 2rem',
                                                fontSize: '1rem',
                                                opacity: submitting ? 0.65 : 1,
                                                cursor: submitting ? 'not-allowed' : 'pointer',
                                            }}
                                            aria-busy={submitting}
                                        >
                                            {submitting ? (
                                                <>
                                                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                        <circle
                                                            cx="12"
                                                            cy="12"
                                                            r="10"
                                                            stroke="currentColor"
                                                            strokeWidth="3"
                                                            strokeDasharray="31.4"
                                                            strokeDashoffset="10"
                                                        />
                                                    </svg>
                                                    Sending...
                                                </>
                                            ) : (
                                                'Send Message →'
                                            )}
                                        </button>

                                        <p
                                            className="text-center"
                                            style={{ color: 'var(--color-muted)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}
                                        >
                                            We respond within 1 business day · No spam, ever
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