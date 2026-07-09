// src/components/layout/Footer.tsx
'use client'
import Link from 'next/link'
import Image from 'next/image'

const usefulLinks = [
    { href: '/about-us', label: 'About us' },
    { href: '/say-hi', label: 'Say hi' },
    { href: '/career', label: 'Career' },
    { href: '/terms', label: 'Terms and conditions' },
    { href: '/privacy-policy', label: 'Privacy policy' },
    { href: '/make-a-payment', label: 'Make a Payment' },
]

const socials = [
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/Deltax.MN/',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
        bg: '#1877F2',
    },
    {
        label: 'X (Twitter)',
        href: 'https://x.com/deltadrive2',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
        bg: '#000000',
    },
    {
        label: 'Instagram',
        href: 'https://instagram.com',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
        ),
        bg: 'radial-gradient(circle at 30% 110%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/deltaxsolutions/',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
        bg: '#0A66C2',
    },
]

export function Footer() {
    return (
        <footer style={{ position: 'relative', overflow: 'hidden' }} aria-label="Site footer">

            {/* ── Background image ── */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <Image
                    src="/images/Footer.jpeg"
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover object-center"
                    quality={100}
                    aria-hidden="true"
                />
                {/* Dark overlay — matches the screenshot (dark grey semi-transparent shade) */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(15, 15, 20, 0.82)',
                    }}
                    aria-hidden="true"
                />
            </div>

            {/* ── Content ── */}
            <div className="section-container" style={{ position: 'relative', zIndex: 1, paddingTop: '5rem', paddingBottom: '2rem' }}>

                {/* Main grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">

                    {/* Col 1 — Brand */}
                    <div>
                        {/* Footer logo */}
                        <Link href="/" aria-label="DeltaX Solutions home">
                            <div style={{ position: 'relative', width: '160px', height: '120px', marginBottom: '1rem' }}>
                                <Image
                                    src="/images/footerlogo.png"
                                    alt="DeltaX Solutions logo"
                                    fill
                                    sizes="160px"
                                    className="object-contain object-left"
                                />
                            </div>
                        </Link>

                        <p style={{
                            color: 'rgba(255,255,255,0.75)',
                            fontSize: '0.95rem',
                            lineHeight: 1.7,
                            maxWidth: '300px',
                            marginBottom: '1.5rem',
                        }}>
                            Building a whole new meaning for business intelligence, and making the world a better place.
                        </p>

                        {/* Social icons */}
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: s.bg,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff',
                                        transition: 'transform 0.2s, opacity 0.2s',
                                        flexShrink: 0,
                                    }}
                                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.12)')}
                                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 — Useful links */}
                    <div>
                        <h3 style={{
                            color: '#FFFFFF',
                            fontWeight: 700,
                            fontSize: '1.05rem',
                            marginBottom: '1.25rem',
                            letterSpacing: '0.01em',
                        }}>
                            Useful links
                        </h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {usefulLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        style={{
                                            color: 'rgba(255,255,255,0.7)',
                                            fontSize: '0.95rem',
                                            transition: 'color 0.2s',
                                            textDecoration: 'none',
                                        }}
                                        onMouseEnter={e => ((e.target as HTMLElement).style.color = '#fff')}
                                        onMouseLeave={e => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.7)')}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 — Useful information */}
                    <div>
                        <h3 style={{
                            color: '#FFFFFF',
                            fontWeight: 700,
                            fontSize: '1.05rem',
                            marginBottom: '1.25rem',
                            letterSpacing: '0.01em',
                        }}>
                            Useful Information
                        </h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                            {/* Hours */}
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                    stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round"
                                    style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                                    Operating hours: 8 AM to 5 PM, Monday through Friday
                                </span>
                            </li>
                            {/* Location */}
                            <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                    stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round"
                                    style={{ flexShrink: 0 }} aria-hidden="true">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="2" y1="12" x2="22" y2="12" />
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                </svg>
                                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>
                                    Minnesota, USA
                                </span>
                            </li>
                            {/* Email */}
                            <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                                    stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round"
                                    style={{ flexShrink: 0 }} aria-hidden="true">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <a
                                    href="mailto:hello@deltax.solutions"
                                    style={{
                                        color: 'rgba(255,255,255,0.75)',
                                        fontSize: '0.95rem',
                                        textDecoration: 'none',
                                        transition: 'color 0.2s',
                                    }}
                                    onMouseEnter={e => ((e.target as HTMLElement).style.color = '#fff')}
                                    onMouseLeave={e => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.75)')}
                                >
                                    Contact us at hello@deltax.solutions
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* ── Bottom bar ── */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.12)',
                    paddingTop: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
                        DeltaX Solutions © {new Date().getFullYear()} All rights reserved
                    </p>
                </div>
            </div>
        </footer>
    )
}