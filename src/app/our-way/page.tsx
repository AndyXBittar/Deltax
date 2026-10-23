// src/app/our-way/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
    title: 'Our Way — How We Build Software | DeltaX Solutions',
    description:
        "Discover DeltaX Solutions' development process — from discovery and design to development, testing, and launch. Our proven methodology delivers results.",
    alternates: { canonical: 'https://deltax.solutions/our-way/' },
}

const steps = [
    {
        number: '01',
        phase: 'Discovery',
        title: 'Understand Your Vision',
        description:
            "We start by deeply understanding your business, your users, and the problem you're solving. Through stakeholder interviews, competitor analysis, and market research, we map out exactly what success looks like for you.",
        deliverables: ['Project Brief', 'Requirements Document', 'Timeline & Budget'],
    },
    {
        number: '02',
        phase: 'Design',
        title: 'Craft the Experience',
        description:
            'Our designers translate insights into wireframes, then high-fidelity prototypes. We iterate with you until the design is exactly right — before a single line of code is written. User testing validates every decision.',
        deliverables: ['Wireframes', 'Interactive Prototype', 'Design System'],
    },
    {
        number: '03',
        phase: 'Development',
        title: 'Build with Precision',
        description:
            'Our engineers write clean, maintainable, and scalable code using modern frameworks. Agile sprints keep you in the loop — you see real progress every two weeks. No surprises, no black boxes.',
        deliverables: ['Production Code', 'Code Reviews', 'Sprint Demos'],
    },
    {
        number: '04',
        phase: 'Testing',
        title: 'Ensure Quality',
        description:
            'Rigorous QA testing — automated and manual — covers every edge case. Performance audits, security checks, and accessibility reviews ensure your product is bulletproof before it ever reaches users.',
        deliverables: ['QA Report', 'Performance Audit', 'Security Review'],
    },
    {
        number: '05',
        phase: 'Launch',
        title: 'Go Live with Confidence',
        description:
            "We handle deployment, monitoring, and post-launch support. Your launch is not the end — it's the beginning. We track metrics, gather user feedback, and help you iterate to keep growing.",
        deliverables: ['Deployment', 'Monitoring Setup', 'Post-Launch Support'],
    },
]

const values = [
    {
        title: 'Transparency',
        description: "No black boxes. You see exactly what we're building and why, at every step.",
    },
    {
        title: 'Craftsmanship',
        description: 'We take pride in clean code, thoughtful design, and attention to every detail.',
    },
    {
        title: 'Partnership',
        description: "We're not vendors — we're your technical co-founders. Your success is our success.",
    },
    {
        title: 'Speed',
        description: 'We move fast without breaking things. Agile sprints deliver real results, fast.',
    },
]

const sectionHeading = {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    color: 'var(--color-text)',
    lineHeight: 1.15,
    letterSpacing: '-0.01em',
} as const

export default function OurWayPage() {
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
                        <h1
                            style={{
                                fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6rem)',
                                fontWeight: 900, color: 'var(--color-text)', lineHeight: 1, marginBottom: '1rem',
                            }}
                        >
                            Our <span style={{ color: 'var(--color-red)' }}>Way.</span>
                        </h1>
                        <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', maxWidth: '560px', lineHeight: 1.6 }}>
                            We hold the belief that creating something truly remarkable requires both enjoyment and a sincere passion for the process.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* Process steps */}
            <section className="section-py" aria-label="Development process">
                <div className="section-container">
                    <AnimateIn className="mb-14">
                        <span className="tag mb-4 block">Process</span>
                        <h2 style={{ ...sectionHeading, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                            How We <span style={{ color: 'var(--color-red)' }}>Work</span>
                        </h2>
                    </AnimateIn>

                    <div className="relative">
                        {/* Vertical timeline line */}
                        <div
                            className="hidden md:block"
                            aria-hidden="true"
                            style={{
                                position: 'absolute', left: '1.5rem', top: 0, bottom: 0, width: '1px',
                                background: 'linear-gradient(to bottom, var(--color-red), var(--color-border), transparent)',
                            }}
                        />

                        <div className="flex flex-col gap-10">
                            {steps.map((step, i) => (
                                <AnimateIn key={step.number} delay={i * 0.08} direction="left">
                                    <article className="relative md:pl-16" aria-labelledby={`step-title-${i}`}>
                                        {/* Timeline dot */}
                                        <div
                                            className="hidden md:flex items-center justify-center"
                                            aria-hidden="true"
                                            style={{
                                                position: 'absolute', left: '0.875rem', top: '0.25rem',
                                                width: '1.25rem', height: '1.25rem', borderRadius: '50%',
                                                border: '2px solid var(--color-red)', background: 'var(--color-bg)',
                                            }}
                                        >
                                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-red)' }} />
                                        </div>

                                        <div className="card">
                                            <span className="tag">{step.phase}</span>
                                            <h3
                                                id={`step-title-${i}`}
                                                style={{ ...sectionHeading, fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)', margin: '0.5rem 0 1rem' }}
                                            >
                                                {step.number}. {step.title}
                                            </h3>
                                            <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
                                                {step.description}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span
                                                    style={{
                                                        fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                                                        color: 'var(--color-muted)', letterSpacing: '0.08em', marginRight: '0.25rem',
                                                    }}
                                                >
                                                    Deliverables:
                                                </span>
                                                {step.deliverables.map((d) => (
                                                    <span
                                                        key={d}
                                                        className="rounded-full"
                                                        style={{
                                                            padding: '5px 14px', border: '1px solid var(--color-border)',
                                                            fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                                                            color: 'var(--color-muted)', letterSpacing: '0.04em',
                                                        }}
                                                    >
                                                        {d}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </article>
                                </AnimateIn>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section
                className="section-py"
                style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}
                aria-label="Our values"
            >
                <div className="section-container">
                    <AnimateIn className="mb-14 text-center">
                        <span className="tag mb-4 block">Values</span>
                        <h2 style={{ ...sectionHeading, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                            What Drives <span style={{ color: 'var(--color-red)' }}>Us</span>
                        </h2>
                    </AnimateIn>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {values.map((value, i) => (
                            <AnimateIn key={value.title} delay={i * 0.08}>
                                <div className="card text-center h-full">
                                    <h3
                                        style={{
                                            fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700,
                                            color: 'var(--color-red)', marginBottom: '0.85rem',
                                        }}
                                    >
                                        {value.title}
                                    </h3>
                                    <p style={{ color: 'var(--color-muted)', fontSize: '0.875rem', lineHeight: 1.7 }}>
                                        {value.description}
                                    </p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section
                className="section-py text-center"
                style={{ borderTop: '1px solid var(--color-border)' }}
                aria-label="Start a project"
            >
                <div className="section-container">
                    <AnimateIn>
                        <h2
                            style={{
                                fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                                fontWeight: 900, color: 'var(--color-text)', lineHeight: 1.05,
                                letterSpacing: '-0.02em', marginBottom: '1.5rem',
                            }}
                        >
                            Ready To Start <span style={{ color: 'var(--color-red)' }}>Your Project?</span>
                        </h2>
                        <p style={{ color: 'var(--color-muted)', maxWidth: '460px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
                            Let&apos;s talk about your vision and turn it into reality together.
                        </p>
                        <Link href="/say-hi" className="btn-primary text-base px-10 py-4">
                            Say Hi
                        </Link>
                    </AnimateIn>
                </div>
            </section>
        </>
    )
}