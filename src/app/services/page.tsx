// src/app/services/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
    title: 'Services — Software Development, UI/UX, CMS & App Development',
    description: 'DeltaX Solutions offers software development, e-commerce, CMS, UI/UX design, and mobile app development.',
    alternates: { canonical: 'https://deltax.solutions/services' },
}

const services = [
    {
        n: '01',
        title: 'Software Development',
        body: 'We create cutting-edge software that recognizes your pain points and solves them quickly. Integrated platforms built for performance, scale, and longevity.',
        tags: ['Web Apps', 'APIs', 'Microservices', 'Cloud'],
        image: '/images/Service1.jpg',
    },
    {
        n: '02',
        title: 'E-commerce Solutions',
        body: 'Online stores built to convert — from order management and payment methods to loyalty systems, shipping integrations, and real-time analytics.',
        tags: ['Order Management', 'Payments', 'Analytics', 'Loyalty'],
        image: '/images/Service2.jpg',
    },
    {
        n: '03',
        title: 'CMS Solutions',
        body: "Dynamic content management that handles any level of complexity and presents it simply. Your team stays in control — no developer required.",
        tags: ['Headless CMS', 'Custom CMS', 'SEO', 'Workflows'],
        image: '/images/Service3.jpg',
    },
    {
        n: '04',
        title: 'UI/UX Design',
        body: 'Research-driven design from wireframe to pixel-perfect UI. We study your users, identify pain points, prototype solutions, and ship interfaces people love.',
        tags: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
        image: '/images/Huddle.png',
    },
]

export default function ServicesPage() {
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
                        <nav
                            className="flex items-center gap-2 mb-10"
                            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-muted)' }}
                        >
                            <Link href="/" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>Home</Link>
                            <span style={{ opacity: 0.4 }}>/</span>
                            <span style={{ color: 'var(--color-red)' }}>Services</span>
                        </nav>
                        <span className="tag mb-6 block">What we build</span>
                        <h1
                            className="font-black mb-8"
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(2.75rem, 7vw, 6.5rem)',
                                lineHeight: 0.96,
                                letterSpacing: '-0.02em',
                                color: 'var(--color-text)',
                                maxWidth: '760px',
                            }}
                        >
                            Our{' '}
                            <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>Services.</span>
                        </h1>
                        <p
                            className="text-base leading-relaxed"
                            style={{ color: 'var(--color-muted)', maxWidth: '500px' }}
                        >
                            From concept to production , every service crafted to move your business forward.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* ── SERVICES LIST ── */}
            <section style={{ background: 'var(--color-bg)' }}>
                {services.map((s, i) => (
                    <div
                        key={s.n}
                        className="border-b"
                        style={{
                            borderColor: 'var(--color-border)',
                            padding: 'clamp(4rem, 8vw, 7rem) 0',
                            background: i % 2 === 1 ? 'var(--color-surface)' : 'var(--color-bg)',
                        }}
                    >
                        <div className="section-container">
                            <AnimateIn>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                                    {/* Image */}
                                    <div style={{ order: i % 2 === 1 ? 2 : 1 }}>
                                        <div
                                            className="relative overflow-hidden rounded-2xl"
                                            style={{
                                                aspectRatio: '4 / 3',
                                                border: '1px solid var(--color-border)',
                                            }}
                                        >
                                            <Image
                                                src={s.image}
                                                alt={s.title}
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 50vw"
                                                className="object-cover"
                                            />
                                            <div
                                                aria-hidden="true"
                                                style={{
                                                    position: 'absolute',
                                                    inset: 0,
                                                    background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 45%)',
                                                }}
                                            />
                                            <span
                                                style={{
                                                    position: 'absolute',
                                                    top: '1.25rem',
                                                    left: '1.25rem',
                                                    fontFamily: 'var(--font-display)',
                                                    fontSize: '2.5rem',
                                                    fontWeight: 900,
                                                    color: '#fff',
                                                    opacity: 0.85,
                                                    lineHeight: 1,
                                                    textShadow: '0 2px 12px rgba(0,0,0,0.4)',
                                                }}
                                            >
                                                {s.n}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Copy */}
                                    <div
                                        className="flex flex-col justify-center"
                                        style={{ order: i % 2 === 1 ? 1 : 2 }}
                                    >
                                        <span className="tag mb-6 block">{s.n} / 04</span>
                                        <h2
                                            className="font-bold mb-5"
                                            style={{
                                                fontFamily: 'var(--font-display)',
                                                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                                                lineHeight: 1.1,
                                                letterSpacing: '-0.02em',
                                                color: 'var(--color-text)',
                                            }}
                                        >
                                            {s.title}
                                        </h2>
                                        <p
                                            className="text-base leading-relaxed mb-8"
                                            style={{ color: 'var(--color-muted)' }}
                                        >
                                            {s.body}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {s.tags.map((t) => (
                                                <span
                                                    key={t}
                                                    className="rounded-full"
                                                    style={{
                                                        padding: '6px 14px',
                                                        border: '1px solid var(--color-border)',
                                                        fontFamily: 'var(--font-mono)',
                                                        fontSize: '0.68rem',
                                                        color: 'var(--color-muted)',
                                                        letterSpacing: '0.06em',
                                                    }}
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                        <Link href="/say-hi" className="btn-primary" style={{ width: 'fit-content' }}>
                                            Start This Project →
                                        </Link>
                                    </div>
                                </div>
                            </AnimateIn>
                        </div>
                    </div>
                ))}
            </section>

            {/* ── CTA ── */}
            <section
                className="text-center"
                style={{ background: 'var(--color-surface)', padding: 'clamp(5rem, 10vw, 9rem) 0' }}
            >
                <div className="section-container">
                    <AnimateIn>
                        <span className="tag mb-6 block">Let&apos;s work together</span>
                        <h2
                            className="font-black mb-6"
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                                lineHeight: 0.96,
                                letterSpacing: '-0.025em',
                                color: 'var(--color-text)',
                            }}
                        >
                            What are you<br />
                            <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>waiting for?</span>
                        </h2>
                        <p
                            className="mx-auto mb-10"
                            style={{ color: 'var(--color-muted)', maxWidth: '400px', lineHeight: 1.7 }}
                        >
                            Put your business on the right track , let&apos;s build something extraordinary.
                        </p>
                        <Link href="/say-hi" className="btn-primary text-base px-10 py-4">
                            Get Started →
                        </Link>
                    </AnimateIn>
                </div>
            </section>
        </>
    )
}