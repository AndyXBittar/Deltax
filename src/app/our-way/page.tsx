// src/app/our-way/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
    title: 'Our Way — How We Build Software | DeltaX Solutions',
    description:
        'Discover DeltaX Solutions\' development process — from discovery and design to development, testing, and launch. Our proven methodology delivers results.',
    alternates: { canonical: 'https://deltax.solutions/our-way' },
}

const steps = [
    {
        phase: 'Discovery',
        title: 'Understand Your Vision',
        description:
            'We start by deeply understanding your business, your users, and the problem you\'re solving. Through stakeholder interviews, competitor analysis, and market research, we map out exactly what success looks like for you.',
        deliverables: ['Project Brief', 'Requirements Document', 'Timeline & Budget'],
    },
    {
        phase: 'Design',
        title: 'Craft the Experience',
        description:
            'Our designers translate insights into wireframes, then high-fidelity prototypes. We iterate with you until the design is exactly right — before a single line of code is written. User testing validates every decision.',
        deliverables: ['Wireframes', 'Interactive Prototype', 'Design System'],
    },
    {
        phase: 'Development',
        title: 'Build with Precision',
        description:
            'Our engineers write clean, maintainable, and scalable code using modern frameworks. Agile sprints keep you in the loop — you see real progress every two weeks. No surprises, no black boxes.',
        deliverables: ['Production Code', 'Code Reviews', 'Sprint Demos'],
    },
    {
        phase: 'Testing',
        title: 'Ensure Quality',
        description:
            'Rigorous QA testing — automated and manual — covers every edge case. Performance audits, security checks, and accessibility reviews ensure your product is bulletproof before it ever reaches users.',
        deliverables: ['QA Report', 'Performance Audit', 'Security Review'],
    },
    {
        phase: 'Launch',
        title: 'Go Live with Confidence',
        description:
            'We handle deployment, monitoring, and post-launch support. Your launch is not the end — it\'s the beginning. We track metrics, gather user feedback, and help you iterate to keep growing.',
        deliverables: ['Deployment', 'Monitoring Setup', 'Post-Launch Support'],
    },
]

const values = [
    { title: 'Transparency', description: 'No black boxes. You see exactly what we\'re building and why, at every step.' },
    { title: 'Craftsmanship', description: 'We take pride in clean code, thoughtful design, and attention to every detail.' },
    { title: 'Partnership', description: 'We\'re not vendors — we\'re your technical co-founders. Your success is our success.' },
    { title: 'Speed', description: 'We move fast without breaking things. Agile sprints deliver real results, fast.' },
]

export default function OurWayPage() {
    return (
        <>
            {/* ── Header ── */}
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
                            <Link href="/" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>Home</Link>
                            <span>/</span>
                            <span style={{ color: 'var(--color-red)' }}>Our Way</span>
                        </nav>
                        <h1
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(3rem, 8vw, 6rem)',
                                fontWeight: 900,
                                color: 'var(--color-text)',
                                lineHeight: 1,
                                marginBottom: '1rem',
                            }}
                        >
                            Our <span style={{ color: 'var(--color-red)' }}>Way</span>
                        </h1>
                        <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', maxWidth: '600px', lineHeight: 1.6 }}>
                            We hold the belief that creating something truly remarkable requires both enjoyment and a sincere passion for the process.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* ── Process steps ── */}
            <section className="section-py" aria-label="Development process">
                <div className="section-container">
                    <AnimateIn style={{ marginBottom: '3.5rem' }}>
                        <span className="tag" style={{ display: 'block', marginBottom: '0.75rem' }}>Process</span>
                        <h2 style={{
                            fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)',
                            fontWeight: 700, color: 'var(--color-text)'
                        }}>
                            How We <span style={{ color: 'var(--color-red)' }}>Work</span>
                        </h2>
                    </AnimateIn>

                    {/* Timeline */}
                    <div style={{ position: 'relative' }}>
                        {/* Vertical line */}
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute', left: '23px', top: 0, bottom: 0, width: '1px',
                                background: 'linear-gradient(to bottom, var(--color-red), var(--color-border))',
                                display: 'none',
                            }}
                            className="md:block"
                        />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {steps.map((step, i) => (
                                <AnimateIn key={step.title} delay={i * 0.1} direction="left">
                                    <article
                                        className="card"
                                        style={{ marginLeft: '0', position: 'relative' }}
                                        aria-labelledby={`step-title-${i}`}
                                    >
                                        {/* Timeline dot */}
                                        <div
                                            aria-hidden="true"
                                            style={{
                                                position: 'absolute', left: '-39px', top: '2rem',
                                                width: '18px', height: '18px', borderRadius: '50%',
                                                border: '2px solid var(--color-red)',
                                                background: 'var(--color-bg)',
                                                display: 'none',
                                            }}
                                            className="md:block"
                                        />
                                        <div style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <span style={{
                                                fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                                                color: 'var(--color-red)', letterSpacing: '0.15em', textTransform: 'uppercase'
                                            }}>
                                                {String(i + 1).padStart(2, '0')} — {step.phase}
                                            </span>
                                        </div>
                                        <h3 id={`step-title-${i}`}
                                            style={{
                                                fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                                                fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.75rem'
                                            }}>
                                            {step.title}
                                        </h3>
                                        <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                                            {step.description}
                                        </p>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                                            <span style={{
                                                fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                                                color: 'var(--color-muted)', letterSpacing: '0.1em', marginRight: '4px'
                                            }}>
                                                DELIVERABLES:
                                            </span>
                                            {step.deliverables.map((d) => (
                                                <span key={d} style={{
                                                    padding: '4px 12px', border: '1px solid var(--color-border)',
                                                    borderRadius: '9999px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                                                    color: 'var(--color-muted)'
                                                }}>
                                                    {d}
                                                </span>
                                            ))}
                                        </div>
                                    </article>
                                </AnimateIn>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Values ── */}
            <section
                className="section-py border-t"
                style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}
                aria-label="Our values"
            >
                <div className="section-container">
                    <AnimateIn style={{ marginBottom: '3rem', textAlign: 'center' }}>
                        <span className="tag" style={{ display: 'block', marginBottom: '0.75rem' }}>Values</span>
                        <h2 style={{
                            fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)',
                            fontWeight: 700, color: 'var(--color-text)'
                        }}>
                            What Drives <span style={{ color: 'var(--color-red)' }}>Us</span>
                        </h2>
                    </AnimateIn>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {values.map((value, i) => (
                            <AnimateIn key={value.title} delay={i * 0.1}>
                                <div className="card" style={{ textAlign: 'center' }}>
                                    <h3 style={{
                                        fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700,
                                        color: 'var(--color-red)', marginBottom: '0.75rem'
                                    }}>
                                        {value.title}
                                    </h3>
                                    <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                                        {value.description}
                                    </p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="section-py border-t text-center" style={{ borderColor: 'var(--color-border)' }}>
                <div className="section-container">
                    <AnimateIn>
                        <h2 style={{
                            fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                            fontWeight: 700, color: 'var(--color-text)', marginBottom: '1rem'
                        }}>
                            Ready to Start <span style={{ color: 'var(--color-red)' }}>Your Project?</span>
                        </h2>
                        <p style={{ color: 'var(--color-muted)', maxWidth: '480px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
                            Let&apos;s talk about your vision and turn it into reality together.
                        </p>
                        <Link href="/say-hi" className="btn-primary" style={{ fontSize: '1rem', padding: '0.9rem 2.5rem' }}>
                            Say Hi
                        </Link>
                    </AnimateIn>
                </div>
            </section>
        </>
    )
}