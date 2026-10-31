// src/app/about-us/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
    title: 'About Us — Software Development Company Since 2018 | DeltaX Solutions',
    description:
        'DeltaX Solutions was established in 2018 with a mission to build extraordinary web experiences. Learn about our team, history, and mission in Minnesota.',
    alternates: { canonical: 'https://deltax.solutions/about-us/' },
    openGraph: {
        title: 'About Us | DeltaX Solutions',
        description: 'DeltaX Solutions — established 2018, building world-class software from Minnesota.',
        url: 'https://deltax.solutions/about-us/',
    },
}

const milestones = [
    { year: '2018', event: 'Founded in Minnesota by a close-knit family of developers.' },
    { year: '2019', event: 'Launched our first enterprise ERP platform for a regional B2B client.' },
    { year: '2020', event: 'Expanded to mobile app development; iOS and Android capabilities added.' },
    { year: '2021', event: 'Grew team and launched UI/UX design practice.' },
    { year: '2022', event: 'Delivered 30+ projects across e-commerce, SaaS, and enterprise software.' },
    { year: '2023', event: 'Adopted Next.js and modern cloud architecture as core stack.' },
    { year: '2024', event: 'Serving B2B & B2C clients internationally from our Minnesota base.' },
]

const sectionHeading = {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    color: 'var(--color-text)',
    lineHeight: 1.15,
    letterSpacing: '-0.01em',
} as const

export default function AboutPage() {
    // Re-computed on each build/deploy, so the line below stays current
    const yearsInBusiness = new Date().getFullYear() - 2018
    const lastIndex = milestones.length - 1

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
                            About <span style={{ color: 'var(--color-red)' }}>Us.</span>
                        </h1>
                        <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', maxWidth: '520px', lineHeight: 1.6 }}>
                            We design and develop world-class solutions — one exceptional project at a time.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* Story */}
            <section className="section-py" aria-label="Our story">
                <div className="section-container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        <AnimateIn direction="left">
                            <span className="tag mb-4 block">Unlimited Possibilities</span>
                            <h2 style={{ ...sectionHeading, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '2rem' }}>
                                Developing Solutions That{' '}
                                <span style={{ color: 'var(--color-red)' }}>Redefine Your Workflow</span>
                            </h2>
                            <div
                                style={{
                                    display: 'flex', flexDirection: 'column', gap: '1.25rem',
                                    color: 'var(--color-muted)', lineHeight: 1.8, fontSize: '0.9375rem',
                                }}
                            >
                                <p>
                                    In the beginning, a close-knit family of developers set out with a simple mission: to create extraordinary web experiences. What started as a small endeavor soon blossomed into a vibrant team of experts, united by a passion for innovation.
                                </p>
                                <p>
                                    As we grew, so did our impact. Today, we&apos;re not just a web development company — we&apos;re a trailblazer in reshaping the tech industry. Our journey has been fueled by collaboration, creativity, and a dedication to our clients&apos; visions.
                                </p>
                                <p>
                                    From humble beginnings to groundbreaking achievements, our values remain unchanged. We&apos;re still that family of developers, driven by the same enthusiasm that started it all.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4 mt-10">
                                <Link href="/say-hi" className="btn-primary">Contact Us</Link>
                                <Link href="/services" className="btn-outline">Our Services</Link>
                            </div>
                        </AnimateIn>

                        <AnimateIn direction="right">
                            <div
                                className="relative overflow-hidden rounded-2xl"
                                style={{ aspectRatio: '3 / 4', border: '1px solid var(--color-border)' }}
                            >
                                <Image
                                    src="/images/Team.jpeg"
                                    alt="DeltaX Solutions team"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                />
                                <div
                                    aria-hidden="true"
                                    style={{
                                        position: 'absolute', inset: 0,
                                        background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 55%)',
                                    }}
                                />
                                <div style={{ position: 'absolute', bottom: '1.75rem', left: '1.75rem', right: '1.75rem' }}>
                                    <p
                                        style={{
                                            fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.15em',
                                            textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '4px',
                                        }}
                                    >
                                        Minnesota, USA
                                    </p>
                                    <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500 }}>
                                        Building the future of software, one project at a time.
                                    </p>
                                </div>
                            </div>
                        </AnimateIn>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section
                className="section-py"
                style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}
                aria-label="Our mission and vision"
            >
                <div className="section-container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <AnimateIn direction="left">
                            <div className="card h-full">
                                <span className="tag mb-4 block">Mission</span>
                                <h3 style={{ ...sectionHeading, fontSize: '1.9rem', marginBottom: '1rem' }}>
                                    We Aspire To Be <span style={{ color: 'var(--color-red)' }}>World-Class</span>
                                </h3>
                                <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, fontSize: '0.9375rem' }}>
                                    We aspire to be one of the top software development companies — designing and developing world-class websites and applications in less time while maintaining creative freedom.
                                </p>
                            </div>
                        </AnimateIn>
                        <AnimateIn direction="right">
                            <div className="card h-full">
                                <span className="tag mb-4 block">Vision</span>
                                <h3 style={{ ...sectionHeading, fontSize: '1.9rem', marginBottom: '1rem' }}>
                                    Solutions Across <span style={{ color: 'var(--color-red)' }}>Any Platform</span>
                                </h3>
                                <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, fontSize: '0.9375rem' }}>
                                    DeltaX Solutions serves as a creative center, aiding in the creation of cohesive, expert solutions and delivering them with utmost simplicity, all for the purpose of enhancing the world around us.
                                </p>
                            </div>
                        </AnimateIn>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section
                className="section-py"
                style={{ borderTop: '1px solid var(--color-border)' }}
                aria-label="Company timeline"
            >
                <div className="section-container">
                    <AnimateIn className="mb-14">
                        <span className="tag mb-4 block">History</span>
                        <h2 style={{ ...sectionHeading, fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.75rem' }}>
                            Our <span style={{ color: 'var(--color-red)' }}>Journey</span>
                        </h2>
                        <p style={{ color: 'var(--color-muted)', maxWidth: '460px', lineHeight: 1.7 }}>
                            {yearsInBusiness} years in, and we&apos;re only getting started.
                        </p>
                    </AnimateIn>

                    {/* The rail gets brighter and the dots get bigger with each year,
                        then the line carries on past the last milestone. */}
                    <div style={{ maxWidth: '760px' }}>
                        {milestones.map((item, i) => {
                            const progress = i / lastIndex
                            const dot = 10 + Math.round(progress * 10)
                            return (
                                <AnimateIn key={item.year} delay={i * 0.05}>
                                    <div className="flex gap-4 sm:gap-8">
                                        <span
                                            className="flex-shrink-0 text-right"
                                            style={{
                                                width: '4.25rem',
                                                fontFamily: 'var(--font-display)',
                                                fontSize: '1.5rem',
                                                fontWeight: 900,
                                                lineHeight: '1.75rem',
                                                color: 'var(--color-red)',
                                            }}
                                        >
                                            {item.year}
                                        </span>

                                        <div className="relative flex-shrink-0" style={{ width: '2rem' }} aria-hidden="true">
                                            <div
                                                style={{
                                                    position: 'absolute', left: '50%', transform: 'translateX(-50%)',
                                                    top: 0, bottom: 0, width: '2px',
                                                    background: 'var(--color-red)',
                                                    opacity: 0.25 + progress * 0.75,
                                                }}
                                            />
                                            <span
                                                style={{
                                                    position: 'absolute', left: '50%', transform: 'translateX(-50%)',
                                                    top: `calc(0.875rem - ${dot / 2}px)`,
                                                    width: `${dot}px`, height: `${dot}px`, borderRadius: '50%',
                                                    background: 'var(--color-red)',
                                                    boxShadow: '0 0 0 4px var(--color-bg)',
                                                }}
                                            />
                                        </div>

                                        <p
                                            style={{
                                                color: 'var(--color-muted)', lineHeight: '1.75rem',
                                                fontSize: '0.9375rem', paddingBottom: '2.5rem',
                                            }}
                                        >
                                            {item.event}
                                        </p>
                                    </div>
                                </AnimateIn>
                            )
                        })}

                        {/* Today: an open, pulsing node and a line that fades out instead of ending */}
                        <AnimateIn delay={milestones.length * 0.05}>
                            <div className="flex gap-4 sm:gap-8">
                                <span
                                    className="flex-shrink-0 text-right"
                                    style={{
                                        width: '4.25rem',
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '1.5rem',
                                        fontWeight: 900,
                                        lineHeight: '1.75rem',
                                        color: 'var(--color-text)',
                                    }}
                                >
                                    Today
                                </span>

                                <div className="relative flex-shrink-0" style={{ width: '2rem', minHeight: '11rem' }} aria-hidden="true">
                                    <div
                                        style={{
                                            position: 'absolute', left: '50%', transform: 'translateX(-50%)',
                                            top: 0, bottom: 0, width: '2px',
                                            background:
                                                'repeating-linear-gradient(to bottom, var(--color-red) 0 6px, transparent 6px 14px)',
                                            WebkitMaskImage: 'linear-gradient(to bottom, #000 25%, transparent 100%)',
                                            maskImage: 'linear-gradient(to bottom, #000 25%, transparent 100%)',
                                        }}
                                    />
                                    <span
                                        className="animate-ping"
                                        style={{
                                            position: 'absolute', left: '50%', transform: 'translateX(-50%)',
                                            top: 'calc(0.875rem - 13px)', width: '26px', height: '26px',
                                            borderRadius: '50%', background: 'var(--color-red)', opacity: 0.35,
                                        }}
                                    />
                                    <span
                                        style={{
                                            position: 'absolute', left: '50%', transform: 'translateX(-50%)',
                                            top: 'calc(0.875rem - 13px)', width: '26px', height: '26px',
                                            borderRadius: '50%', background: 'var(--color-red)',
                                            boxShadow: '0 0 0 4px var(--color-bg)',
                                        }}
                                    />
                                </div>

                                <div className="card" style={{ alignSelf: 'flex-start', borderColor: 'rgba(123,28,28,0.35)' }}>
                                    <h3 style={{ ...sectionHeading, fontSize: '1.6rem', marginBottom: '0.6rem' }}>
                                        Still <span style={{ color: 'var(--color-red)' }}>Growing.</span>
                                    </h3>
                                    <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, fontSize: '0.9375rem', marginBottom: '1.25rem' }}>
                                        New clients, new products, and the same family of developers building what comes next.
                                    </p>
                                    <Link href="/say-hi" className="btn-primary">
                                        Be part of the next chapter
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                            <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </AnimateIn>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section
                className="section-py text-center"
                style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}
                aria-label="Join us"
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
                            Join Us On The <span style={{ color: 'var(--color-red)' }}>Journey</span>
                        </h2>
                        <p style={{ color: 'var(--color-muted)', maxWidth: '480px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
                            Continue crafting the future of web development — one exceptional project at a time.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link href="/say-hi" className="btn-primary text-base px-10 py-4">Start a Project</Link>
                            <Link href="/career" className="btn-outline text-base px-10 py-4">Join Our Team</Link>
                        </div>
                    </AnimateIn>
                </div>
            </section>
        </>
    )
}