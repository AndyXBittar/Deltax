// src/app/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { SmokeHero } from '@/components/sections/SmokeHero'

export const metadata: Metadata = {
    title: 'DeltaX Solutions — Top Web & Mobile Development | Minnesota',
    description:
        'DeltaX Solutions crafts cutting-edge web apps, mobile apps, and enterprise software tailored to your business. Serving B2B & B2C clients from Minnesota.',
    alternates: { canonical: 'https://deltax.solutions' },
}

const services = [
    {
        icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect x="2" y="4" width="24" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" /><path d="M8 24h12M14 20v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M8 10l3 3-3 3M14 16h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>),
        title: 'Web Development',
        description: 'Building cutting-edge, state-of-the-art websites and web applications with modern frameworks.',
        href: '/services',
    },
    {
        icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><rect x="8" y="2" width="12" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" /><circle cx="14" cy="21" r="1" fill="currentColor" /><path d="M11 7h6M11 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>),
        title: 'UI/UX Design',
        description: 'Making your app a journey the user desires — research-driven design that converts.',
        href: '/services',
    },
    {
        icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4 8h20M4 14h14M4 20h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="22" cy="20" r="4" stroke="currentColor" strokeWidth="1.5" /><path d="M20 20h4M22 18v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>),
        title: 'CMS Solutions',
        description: 'Dynamic content management systems that handle complexity and present it simply.',
        href: '/services',
    },
    {
        icon: (<svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M14 4L4 9v10l10 5 10-5V9L14 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M4 9l10 5 10-5M14 14v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>),
        title: 'App Development',
        description: 'Apps that are quick, secure, and easy to use across all platforms — iOS, Android & web.',
        href: '/services',
    },
]

const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '2018', label: 'Founded' },
    { value: '24/7', label: 'Support Available' },
    { value: '100%', label: 'Client Focus' },
]

export default function HomePage() {
    return (
        <>
            {/* ── HERO — BWRS smoke image ── */}
            <section
                aria-label="Hero"
                style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16/9',
                    minHeight: '500px',
                    maxHeight: '100vh',
                    overflow: 'hidden',
                }}
            >
                {/* Background photo — full bleed, native img for full quality */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/images/BWRS.png"
                    alt="Woman on rooftop with red smoke flare forming the DeltaX logo and name"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        display: 'block',
                        zIndex: 0,
                    }}
                />

                {/* Subtle dark vignette at bottom so content below reads cleanly */}
                <div
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 1,
                        background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.35) 100%)',
                    }}
                />

                {/* Smoke SVG animation — draws logo + DeltaX from flare tip */}
                <SmokeHero />

                {/* Bottom CTA overlay */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: 'clamp(1.5rem, 4vw, 3rem)',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 3,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.75rem',
                    }}
                >
                    <p style={{
                        color: 'rgba(255,255,255,0.9)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'clamp(0.6rem, 1vw, 0.8rem)',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        textShadow: '0 1px 4px rgba(0,0,0,0.6)',
                    }}>
                        The Dawn of an Extraordinary Era
                    </p>
                    <Link href="/say-hi" className="btn-primary" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
                        Get a Consultant →
                    </Link>
                </div>
            </section>

            {/* ── INTRO ── */}
            <section className="section-py border-t" style={{ borderColor: 'var(--color-border)' }} aria-label="Introduction">
                <div className="section-container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimateIn direction="left">
                            <span className="tag mb-4 block">What we do</span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
                                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                                B2B or B2C,{' '}
                                <span style={{ color: 'var(--color-red)' }}>We Are In!</span>
                            </h2>
                            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--color-muted)' }}>
                                Whatever business intelligence challenges you are facing today, we can assist you by
                                providing a variety of business solutions and intelligence products tailored precisely
                                to your needs.
                            </p>
                            <Link href="/services" className="btn-outline">Learn More</Link>
                        </AnimateIn>
                        <AnimateIn direction="right">
                            <div className="grid grid-cols-2 gap-4">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="card text-center" aria-label={`${stat.value} ${stat.label}`}>
                                        <div className="text-4xl font-bold mb-2"
                                            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-red)' }}>
                                            {stat.value}
                                        </div>
                                        <div className="text-xs tracking-widest uppercase"
                                            style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-muted)' }}>
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </AnimateIn>
                    </div>
                </div>
            </section>

            {/* ── SERVICES ── */}
            <section className="section-py border-t"
                style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}
                aria-label="Services">
                <div className="section-container">
                    <AnimateIn className="text-center mb-14">
                        <span className="tag mb-4 block">Capabilities</span>
                        <h2 className="text-4xl md:text-5xl font-bold"
                            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                            What Our Team <span style={{ color: 'var(--color-red)' }}>Can Offer You</span>
                        </h2>
                        <p className="mt-4 max-w-xl mx-auto" style={{ color: 'var(--color-muted)' }}>
                            A wide variety of technical and development solutions that fit your growing business needs.
                        </p>
                    </AnimateIn>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {services.map((service, i) => (
                            <AnimateIn key={service.title} delay={i * 0.1}>
                                <Link href={service.href} className="card group flex flex-col h-full"
                                    aria-label={`Learn about ${service.title}`}>
                                    <div className="mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1"
                                        style={{ color: 'var(--color-red)' }}>{service.icon}</div>
                                    <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--color-text)' }}>{service.title}</h3>
                                    <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-muted)' }}>{service.description}</p>
                                    <div className="mt-4 flex items-center gap-1.5 text-xs font-mono tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
                                        style={{ color: 'var(--color-red)' }}>EXPLORE →</div>
                                </Link>
                            </AnimateIn>
                        ))}
                    </div>

                    {/* TeamC.avif below service cards */}
                    <AnimateIn className="mt-14">
                        <div style={{ width: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--color-border)', lineHeight: 0 }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/images/TeamC.avif"
                                alt="DeltaX Solutions team collaborating together"
                                style={{ width: '100%', height: 'clamp(260px, 40vw, 520px)', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                            />
                        </div>
                    </AnimateIn>
                </div>
            </section>

            {/* ── FAST, SECURE, STYLISH ── */}
            <section className="section-py border-t" style={{ borderColor: 'var(--color-border)' }} aria-label="Why DeltaX">
                <div className="section-container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <AnimateIn direction="left">
                            <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--color-border)', lineHeight: 0 }}>
                                <video autoPlay loop muted playsInline aria-label="DeltaX Solutions showcase video"
                                    style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '480px', objectFit: 'cover' }}>
                                    <source src="/images/Deltaxhome.mp4" type="video/mp4" />
                                </video>
                            </div>
                        </AnimateIn>
                        <AnimateIn direction="right">
                            <span className="tag mb-4 block">Why DeltaX</span>
                            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6"
                                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                                Fast, Secure, <span style={{ color: 'var(--color-red)' }}>and Stylish!</span>
                            </h2>
                            <p className="leading-relaxed mb-8" style={{ color: 'var(--color-muted)' }}>
                                Our dedicated team collaborates closely with you to craft exceptional mobile apps and
                                websites precisely aligned with your requirements.
                            </p>
                            <div className="space-y-4">
                                {[
                                    { label: 'Premium Support', desc: '24/7 live support to keep your business running' },
                                    { label: 'Cross-Platform', desc: 'Web, iOS, Android — one team, all platforms' },
                                    { label: 'Secure Software', desc: 'Security-first architecture on every project' },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-start gap-4">
                                        <div className="mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                                            style={{ borderColor: 'var(--color-red)' }}>
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--color-red)' }} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--color-text)' }}>{item.label}</p>
                                            <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Link href="/say-hi" className="btn-primary mt-8 inline-flex">
                                Contact Us
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                    <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </AnimateIn>
                    </div>
                </div>
            </section>

            {/* ── PRODUCTS ── */}
            <section className="section-py border-t topo-bg relative" style={{ borderColor: 'var(--color-border)' }} aria-label="Products">
                <div className="section-container relative z-10">
                    <AnimateIn className="text-center mb-14">
                        <span className="tag mb-4 block">Products</span>
                        <h2 className="text-4xl md:text-5xl font-bold"
                            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                            Among Our <span style={{ color: 'var(--color-red)' }}>Products</span>
                        </h2>
                    </AnimateIn>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            { title: 'E-commerce Solutions', description: 'A smart, user-friendly platform for launching your online business — from order management to payment methods, loyalty systems, and shipping integrations.', tag: 'E-COMMERCE' },
                            { title: 'ERP Solutions', description: 'Building custom enterprise solutions that fit your growing business — integrated platforms capable of solving complex operational challenges quickly.', tag: 'ENTERPRISE' },
                        ].map((product, i) => (
                            <AnimateIn key={product.title} delay={i * 0.15}>
                                <div className="card">
                                    <span className="tag mb-4 block">{product.tag}</span>
                                    <h3 className="text-2xl font-bold mb-4"
                                        style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>{product.title}</h3>
                                    <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--color-muted)' }}>{product.description}</p>
                                    <Link href="/say-hi" className="btn-outline text-xs px-5 py-2.5">Request a Demo</Link>
                                </div>
                            </AnimateIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-28 border-t text-center" style={{ borderColor: 'var(--color-border)' }} aria-label="CTA">
                <div className="section-container">
                    <AnimateIn>
                        <span className="tag mb-6 block">Ready?</span>
                        <h2 className="text-5xl md:text-7xl font-bold mb-6"
                            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                            Unlock Your Potential.<br />
                            <span style={{ color: 'var(--color-red)' }}>Let's Begin.</span>
                        </h2>
                        <p className="max-w-xl mx-auto mb-10" style={{ color: 'var(--color-muted)' }}>
                            Unleash your imagination, and we'll bring your vision to life.
                        </p>
                        <Link href="/say-hi" className="btn-primary text-base px-10 py-4">
                            Elevate Your Business →
                        </Link>
                    </AnimateIn>
                </div>
            </section>
        </>
    )
}