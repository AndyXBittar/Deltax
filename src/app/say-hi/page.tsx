// src/app/say-hi/page.tsx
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

const inputStyle = (hasError: boolean) => ({
    width: '100%',
    background: 'var(--color-card)',
    border: `1px solid ${hasError ? '#ef4444' : 'var(--color-border)'}`,
    borderRadius: '8px',
    padding: '12px 16px',
    color: 'var(--color-text)',
    fontSize: '14px',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.2s',
})

export default function SayHiPage() {
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [serverError, setServerError] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormValues>({ resolver: zodResolver(schema) })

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
                setSubmitting(false)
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
            {/* Header */}
            <section
                className="topo-bg"
                style={{
                    position: 'relative',
                    paddingTop: 'clamp(100px, 14vw, 160px)',
                    paddingBottom: 'clamp(2rem, 5vw, 4rem)',
                    borderBottom: '1px solid var(--color-border)',
                }}
            >
                <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
                    <AnimateIn>
                        <nav
                            style={{
                                display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem',
                                fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-muted)'
                            }}
                            aria-label="Breadcrumb"
                        >
                            <Link href="/" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}
                                onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--color-red)')}
                                onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--color-muted)')}>
                                Home
                            </Link>
                            <span>/</span>
                            <span style={{ color: 'var(--color-red)' }}>Contact us</span>
                        </nav>
                        <h1
                            style={{
                                fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6rem)',
                                fontWeight: 900, color: 'var(--color-text)', lineHeight: 1, marginBottom: '1rem'
                            }}
                        >
                            Say <span style={{ color: 'var(--color-red)' }}>Hi.</span>
                        </h1>
                        <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', maxWidth: '520px', lineHeight: 1.6 }}>
                            Tell us about your project. We&apos;ll get back to you within one business day.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* Form + Info */}
            <section className="section-py" aria-label="Contact form">
                <div className="section-container">
                    <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: '4rem' }}>

                        {/* Sidebar info */}
                        <AnimateIn direction="left" className="lg:col-span-1">
                            <div style={{ position: 'sticky', top: '100px', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                                <div>
                                    <span className="tag" style={{ display: 'block', marginBottom: '1rem' }}>Get in touch</span>
                                    <h2 style={{
                                        fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700,
                                        color: 'var(--color-text)', lineHeight: 1.2, marginBottom: '1rem'
                                    }}>
                                        Let&apos;s Build <span style={{ color: 'var(--color-red)' }}>Together</span>
                                    </h2>
                                    <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                                        Whether you&apos;re starting from scratch or leveling up an existing product, we&apos;d love to hear from you.
                                    </p>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                    {[
                                        { label: 'Email', value: 'Hello@deltax.solutions', href: 'mailto:Hello@deltax.solutions' },
                                        { label: 'Location', value: 'Minnesota, USA', href: null },
                                        { label: 'Hours', value: 'Mon–Fri, 8AM–5PM CT', href: null },
                                    ].map(item => (
                                        <div key={item.label}>
                                            <p style={{
                                                fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-red)',
                                                letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '4px'
                                            }}>
                                                {item.label}
                                            </p>
                                            {item.href
                                                ? <a href={item.href} style={{ color: 'var(--color-text)', fontSize: '0.9rem', textDecoration: 'none' }}>
                                                    {item.value}
                                                </a>
                                                : <p style={{ color: 'var(--color-text)', fontSize: '0.9rem', margin: 0 }}>{item.value}</p>
                                            }
                                        </div>
                                    ))}
                                </div>

                                <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                                    <p style={{
                                        fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-muted)',
                                        letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem'
                                    }}>
                                        Response Time
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{
                                            width: '8px', height: '8px', borderRadius: '50%',
                                            background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite'
                                        }} />
                                        <span style={{ color: 'var(--color-text)', fontSize: '0.9rem' }}>Within 1 business day</span>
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
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="card"
                                        style={{
                                            display: 'flex', flexDirection: 'column', alignItems: 'center',
                                            justifyContent: 'center', textAlign: 'center', padding: '5rem 2rem'
                                        }}
                                        role="alert"
                                        aria-live="polite"
                                    >
                                        <div style={{
                                            width: '64px', height: '64px', borderRadius: '50%',
                                            border: '2px solid var(--color-red)', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem'
                                        }}>
                                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                                                <path d="M5 14l7 7L23 7" stroke="var(--color-red)" strokeWidth="2.5"
                                                    strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <h3 style={{
                                            fontFamily: 'var(--font-display)', fontSize: '2rem',
                                            color: 'var(--color-text)', marginBottom: '0.75rem', fontWeight: 700
                                        }}>
                                            Message Sent!
                                        </h3>
                                        <p style={{ color: 'var(--color-muted)', marginBottom: '2rem', maxWidth: '360px' }}>
                                            Thanks for reaching out. We&apos;ll review your project and get back to you within one business day.
                                        </p>
                                        <button onClick={() => setSubmitted(false)} className="btn-outline">
                                            Send Another Message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        onSubmit={handleSubmit(onSubmit)}
                                        noValidate
                                        aria-label="Contact form"
                                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                                    >
                                        {/* Name + Email */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.5rem' }}>
                                            <div>
                                                <label htmlFor="name" style={{
                                                    display: 'block', fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.65rem', color: 'var(--color-red)', letterSpacing: '0.15em',
                                                    textTransform: 'uppercase', marginBottom: '8px'
                                                }}>
                                                    Name *
                                                </label>
                                                <input id="name" type="text" autoComplete="name"
                                                    {...register('name')}
                                                    placeholder="John Smith"
                                                    style={inputStyle(!!errors.name)}
                                                />
                                                {errors.name && (
                                                    <p role="alert" style={{
                                                        color: '#ef4444', fontSize: '0.75rem',
                                                        fontFamily: 'var(--font-mono)', marginTop: '6px'
                                                    }}>
                                                        {errors.name.message}
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label htmlFor="email" style={{
                                                    display: 'block', fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.65rem', color: 'var(--color-red)', letterSpacing: '0.15em',
                                                    textTransform: 'uppercase', marginBottom: '8px'
                                                }}>
                                                    Email *
                                                </label>
                                                <input id="email" type="email" autoComplete="email"
                                                    {...register('email')}
                                                    placeholder="john@company.com"
                                                    style={inputStyle(!!errors.email)}
                                                />
                                                {errors.email && (
                                                    <p role="alert" style={{
                                                        color: '#ef4444', fontSize: '0.75rem',
                                                        fontFamily: 'var(--font-mono)', marginTop: '6px'
                                                    }}>
                                                        {errors.email.message}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Company */}
                                        <div>
                                            <label htmlFor="company" style={{
                                                display: 'block', fontFamily: 'var(--font-mono)',
                                                fontSize: '0.65rem', color: 'var(--color-red)', letterSpacing: '0.15em',
                                                textTransform: 'uppercase', marginBottom: '8px'
                                            }}>
                                                Company <span style={{ color: 'var(--color-muted)' }}>(optional)</span>
                                            </label>
                                            <input id="company" type="text" autoComplete="organization"
                                                {...register('company')}
                                                placeholder="Acme Corp"
                                                style={inputStyle(false)}
                                            />
                                        </div>

                                        {/* Service + Budget */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '1.5rem' }}>
                                            <div>
                                                <label htmlFor="service" style={{
                                                    display: 'block', fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.65rem', color: 'var(--color-red)', letterSpacing: '0.15em',
                                                    textTransform: 'uppercase', marginBottom: '8px'
                                                }}>
                                                    Service Needed *
                                                </label>
                                                <select id="service" {...register('service')}
                                                    style={{ ...inputStyle(!!errors.service), appearance: 'none', cursor: 'pointer' }}>
                                                    <option value="">Select a service...</option>
                                                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                                {errors.service && (
                                                    <p role="alert" style={{
                                                        color: '#ef4444', fontSize: '0.75rem',
                                                        fontFamily: 'var(--font-mono)', marginTop: '6px'
                                                    }}>
                                                        {errors.service.message}
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label htmlFor="budget" style={{
                                                    display: 'block', fontFamily: 'var(--font-mono)',
                                                    fontSize: '0.65rem', color: 'var(--color-red)', letterSpacing: '0.15em',
                                                    textTransform: 'uppercase', marginBottom: '8px'
                                                }}>
                                                    Budget Range *
                                                </label>
                                                <select id="budget" {...register('budget')}
                                                    style={{ ...inputStyle(!!errors.budget), appearance: 'none', cursor: 'pointer' }}>
                                                    <option value="">Select a range...</option>
                                                    {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                                                </select>
                                                {errors.budget && (
                                                    <p role="alert" style={{
                                                        color: '#ef4444', fontSize: '0.75rem',
                                                        fontFamily: 'var(--font-mono)', marginTop: '6px'
                                                    }}>
                                                        {errors.budget.message}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label htmlFor="message" style={{
                                                display: 'block', fontFamily: 'var(--font-mono)',
                                                fontSize: '0.65rem', color: 'var(--color-red)', letterSpacing: '0.15em',
                                                textTransform: 'uppercase', marginBottom: '8px'
                                            }}>
                                                Tell Us About Your Project *
                                            </label>
                                            <textarea id="message" rows={6}
                                                {...register('message')}
                                                placeholder="Describe your project, goals, timeline, and any requirements..."
                                                style={{ ...inputStyle(!!errors.message), resize: 'none' }}
                                            />
                                            {errors.message && (
                                                <p role="alert" style={{
                                                    color: '#ef4444', fontSize: '0.75rem',
                                                    fontFamily: 'var(--font-mono)', marginTop: '6px'
                                                }}>
                                                    {errors.message.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Server error */}
                                        {serverError && (
                                            <div role="alert" style={{
                                                padding: '12px 16px', background: 'rgba(239,68,68,0.1)',
                                                border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px',
                                                color: '#ef4444', fontSize: '0.875rem'
                                            }}>
                                                {serverError}
                                            </div>
                                        )}

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="btn-primary"
                                            style={{
                                                justifyContent: 'center', padding: '1rem 2rem',
                                                fontSize: '0.95rem', opacity: submitting ? 0.65 : 1,
                                                cursor: submitting ? 'not-allowed' : 'pointer'
                                            }}
                                            aria-busy={submitting}
                                        >
                                            {submitting ? (
                                                <>
                                                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24"
                                                        fill="none" aria-hidden="true">
                                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"
                                                            strokeDasharray="31.4" strokeDashoffset="10" />
                                                    </svg>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                                        <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5"
                                                            strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </>
                                            )}
                                        </button>

                                        <p style={{
                                            color: 'var(--color-muted)', fontSize: '0.75rem',
                                            textAlign: 'center', fontFamily: 'var(--font-mono)'
                                        }}>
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