import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
    title: 'About Us , Software Development Company Since 2018 | DeltaX Solutions',
    description: 'DeltaX Solutions was established in 2018 with a mission to build extraordinary web experiences.',
    alternates: { canonical: 'https://deltax.solutions/about-us' },
}

const milestones = [
    { year: '2018', event: 'Founded in Minnesota by a close-knit family of developers.' },
    { year: '2019', event: 'Launched our first enterprise ERP platform for a regional B2B client.' },
    { year: '2020', event: 'Expanded to mobile app development , iOS and Android capabilities added.' },
    { year: '2021', event: 'Grew the team and launched a dedicated UI/UX design practice.' },
    { year: '2022', event: 'Delivered 30+ projects across e-commerce, SaaS, and enterprise software.' },
    { year: '2023', event: 'Adopted Next.js and modern cloud architecture as our core stack.' },
    { year: '2024', event: 'Serving B2B & B2C clients internationally from our Minnesota base.' },
]

export default function AboutPage() {
    return (
        <>
            {/* ── HEADER ── */}
            <section className="topo-bg" style={{
                position: 'relative',
                paddingTop: 'clamp(120px, 16vw, 200px)',
                paddingBottom: 'clamp(4rem, 8vw, 7rem)',
                borderBottom: '1px solid var(--color-border)',
            }}>
                <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
                    <AnimateIn>
                        <nav style={{
                            display: 'flex', gap: '8px', alignItems: 'center',
                            fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                            color: 'var(--color-muted)', marginBottom: '2.5rem'
                        }}>
                            <Link href="/" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>Home</Link>
                            <span style={{ opacity: 0.4 }}>/</span>
                            <span style={{ color: 'var(--color-red)' }}>About Us</span>
                        </nav>
                        <p className="tag" style={{ marginBottom: '1.5rem' }}>Est. 2018 · Minnesota</p>
                        <h1 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(3rem, 7vw, 6rem)',
                            fontWeight: 900,
                            lineHeight: 0.95,
                            marginBottom: '2rem',
                            maxWidth: '640px'
                        }}>
                            About<br />
                            <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>Us.</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: 'var(--color-muted)', maxWidth: '500px' }}>
                            We design and develop world-class digital solutions , one extraordinary project at a time.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* ── STORY ── */}
            <section style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,10vw,9rem) 0' }}>
                <div className="section-container">
                    <div style={{
                        display: 'grid', alignItems: 'start',
                        gridTemplateColumns: 'repeat(1,1fr)', gap: 'clamp(3rem,6vw,6rem)',
                    }} className="lg:grid-cols-2">

                        <AnimateIn direction="left">
                            <p className="tag" style={{ marginBottom: '1.5rem' }}>Our story</p>
                            <h2 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                                fontWeight: 900,
                                lineHeight: 1.05,
                                marginBottom: '2rem'
                            }}>
                                Built by people who{' '}
                                <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>love</span>{' '}
                                what they make.
                            </h2>
                            <div style={{
                                display: 'flex', flexDirection: 'column', gap: '1.25rem',
                                color: 'var(--color-muted)', lineHeight: 1.8, fontSize: '0.9375rem', marginBottom: '2.5rem'
                            }}>
                                <p>A close-knit family of developers set out with one mission: to create extraordinary digital experiences. What started small soon grew into a team united by a shared passion for innovation and craft.</p>
                                <p>Today we&apos;re more than a web development company , we&apos;re a creative force reshaping how businesses operate in the digital world. Every project is fueled by collaboration, curiosity, and an obsession with quality.</p>
                                <p>From humble beginnings to international clients, our values have never changed. We&apos;re still that same family of developers, driven by the same fire that started it all.</p>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <Link href="/say-hi" className="btn-primary">Work with us</Link>
                                <Link href="/services" className="btn-outline">Our services</Link>
                            </div>
                        </AnimateIn>

                        <AnimateIn direction="right">
                            {/* Team photo */}
                            <div style={{ position: 'relative' }}>
                                <div style={{
                                    position: 'relative', aspectRatio: '3/4',
                                    borderRadius: '20px', overflow: 'hidden',
                                    border: '1px solid var(--color-border)',
                                    boxShadow: '0 32px 80px rgba(0,0,0,0.1)',
                                }}>
                                    <Image
                                        src="/images/about-team.jpg"
                                        alt="DeltaX Solutions team"
                                        fill sizes="(max-width:768px) 100vw, 50vw"
                                        className="object-cover"
                                    />
                                    <div style={{
                                        position: 'absolute', inset: 0,
                                        background: 'linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 50%)',
                                    }} aria-hidden="true" />
                                    <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                                        <p style={{
                                            fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                                            letterSpacing: '0.15em', textTransform: 'uppercase',
                                            color: 'rgba(255,255,255,0.55)', marginBottom: '4px'
                                        }}>Minnesota, USA</p>
                                        <p style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>
                                            Building the future of software.
                                        </p>
                                    </div>
                                </div>
                                {/* Stats overlay card */}
                                <div style={{
                                    position: 'absolute', bottom: '-2rem', right: '-1.5rem',
                                    background: 'var(--color-red)', borderRadius: '16px',
                                    padding: '1.5rem 2rem',
                                    boxShadow: '0 16px 48px rgba(123,28,28,0.35)',
                                }}>
                                    <p style={{
                                        fontFamily: 'var(--font-display)', fontSize: '2.5rem',
                                        fontWeight: 900, color: '#fff', lineHeight: 1
                                    }}>50+</p>
                                    <p style={{
                                        fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                                        letterSpacing: '0.12em', textTransform: 'uppercase',
                                        color: 'rgba(255,255,255,0.6)', marginTop: '4px'
                                    }}>Projects shipped</p>
                                </div>
                            </div>
                        </AnimateIn>
                    </div>
                </div>
            </section>

            {/* ── MISSION / VISION ── */}
            <section style={{ background: 'var(--color-surface)', padding: 'clamp(5rem,10vw,9rem) 0' }}>
                <div className="section-container">
                    <AnimateIn style={{ marginBottom: '4rem' }}>
                        <p style={{
                            fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.18em',
                            textTransform: 'uppercase', color: 'var(--color-muted)', marginBottom: '1.5rem'
                        }}>
                            What we stand for
                        </p>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2rem,4vw,3.5rem)',
                            fontWeight: 900, color: 'var(--color-text)',
                            lineHeight: 0.96, letterSpacing: '-0.02em',
                        }}>
                            Mission &{' '}
                            <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>Vision.</span>
                        </h2>
                    </AnimateIn>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' }}>
                        {[
                            {
                                label: 'Mission',
                                title: 'World-class software for every business.',
                                body: 'We design and develop world-class websites and applications , faster, smarter, and more beautifully than anyone expects.',
                            },
                            {
                                label: 'Vision',
                                title: 'A creative center for the digital world.',
                                body: 'DeltaX serves as the creative engine behind cohesive, expert digital solutions , delivered simply, built to last.',
                            },
                        ].map((item, i) => (
                            <AnimateIn key={item.label} delay={i * 0.12}>
                                <div className="card">
                                    <span style={{
                                        fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                                        letterSpacing: '0.15em', textTransform: 'uppercase',
                                        color: 'var(--color-red)', display: 'block', marginBottom: '1.5rem'
                                    }}>
                                        {item.label}
                                    </span>
                                    <h3 style={{
                                        fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem,2.5vw,2rem)',
                                        fontWeight: 700, color: 'var(--color-text)', lineHeight: 1.2, marginBottom: '1rem'
                                    }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--color-muted)' }}>
                                        {item.body}
                                    </p>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TIMELINE ── */}
            <section style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,10vw,9rem) 0' }}>
                <div className="section-container">
                    <AnimateIn style={{ marginBottom: '4rem' }}>
                        <p className="tag" style={{ marginBottom: '1.5rem' }}>History</p>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                            fontWeight: 900
                        }}>
                            Our{' '}
                            <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>journey.</span>
                        </h2>
                    </AnimateIn>
                    <div>
                        {milestones.map((m, i) => (
                            <AnimateIn key={m.year} delay={i * 0.06}>
                                <div style={{
                                    display: 'grid', gridTemplateColumns: '100px 1fr',
                                    gap: '2rem', padding: '2rem 0',
                                    borderTop: '1px solid var(--color-border)',
                                    alignItems: 'baseline',
                                }}>
                                    <span style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '1.75rem', fontWeight: 900,
                                        color: 'var(--color-red)', lineHeight: 1,
                                    }}>{m.year}</span>
                                    <p style={{ color: 'var(--color-text)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
                                        {m.event}
                                    </p>
                                </div>
                            </AnimateIn>
                        ))}
                        <div style={{ borderTop: '1px solid var(--color-border)' }} />
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section style={{
                background: 'var(--color-surface)', padding: 'clamp(5rem,10vw,9rem) 0',
                textAlign: 'center', borderTop: '1px solid var(--color-border)'
            }}>
                <div className="section-container">
                    <AnimateIn>
                        <p className="tag" style={{ marginBottom: '2rem' }}>Join the journey</p>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                            fontWeight: 900,
                            maxWidth: '520px', margin: '0 auto 1.5rem'
                        }}>
                            Ready to build something that{' '}
                            <span style={{ color: 'var(--color-red)', fontStyle: 'italic' }}>matters?</span>
                        </h2>
                        <p style={{ fontSize: '1.125rem', color: 'var(--color-muted)', maxWidth: '380px', margin: '0 auto 3rem' }}>
                            Whether you&apos;re starting from scratch or leveling up an existing product , we&apos;re ready.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link href="/say-hi" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
                                Start a Project →
                            </Link>
                            <Link href="/career" className="btn-outline" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
                                Join Our Team
                            </Link>
                        </div>
                    </AnimateIn>
                </div>
            </section>
        </>
    )
}