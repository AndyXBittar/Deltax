// src/components/layout/Footer.tsx

The layout shift happens because of two CSS rules working together:

1. ** `gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'` **: This makes the grid create only 3 columns on wide screens because you have 3 root child `<div>`s in the top grid.Each column stretches across the full screen width.
2. ** Missing`wrap` class padding or constraints **: The `wrap` container either lacks horizontal padding / max - width, or its margins aren't centered (`margin: 0 auto`), causing the leftmost column to push directly against the viewport edge.

### Updated Code

    ```tsx
// src/components/layout/Footer.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'

const links = {
    pages: [
        { href: '/about-us', label: 'About Us' },
        { href: '/services', label: 'Services' },
        { href: '/our-way', label: 'Our Way' },
        { href: '/say-hi', label: 'Contact Us' },
        { href: '/career', label: 'Career' },
    ],
    legal: [
        { href: '/terms', label: 'Terms & Conditions' },
        { href: '/privacy-policy', label: 'Privacy Policy' },
        { href: '/make-a-payment', label: 'Make a Payment' },
    ],
}

const socials = [
    {
        label: 'Facebook',
        href: 'https://facebook.com',
        bg: '#1877F2',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
    },
    {
        label: 'X',
        href: 'https://x.com',
        bg: '#000',
        icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
    },
    {
        label: 'Instagram',
        href: 'https://instagram.com',
        bg: 'radial-gradient(circle at 30% 110%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>,
    },
    {
        label: 'LinkedIn',
        href: 'https://linkedin.com',
        bg: '#0A66C2',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>,
    },
]

export function Footer() {
    return (
        <footer style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Background image with dark overlay */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <Image src="/images/Footer.jpeg" alt="" fill
                    sizes="100vw" className="object-cover object-center"
                    quality={100} aria-hidden="true" />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(8,8,10,0.87)',
                }} aria-hidden="true" />
            </div>

            {/* Content */}
            <div className="wrap" style={{ 
                position: 'relative', 
                zIndex: 1, 
                paddingTop: '5rem', 
                paddingBottom: '2rem',
                maxWidth: '1200px',
                margin: '0 auto',
                paddingLeft: '1.5rem',
                paddingRight: '1.5rem'
            }}>

                {/* Top grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr',
                    gap: '3rem',
                    paddingBottom: '3.5rem',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    marginBottom: '2.5rem',
                }}>
                    {/* Brand */}
                    <div>
                        <Link href="/" aria-label="DeltaX Solutions" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
                            <div style={{ position: 'relative', width: '140px', height: '52px' }}>
                                <Image src="/images/footerlogo.png" alt="DeltaX Solutions"
                                    fill sizes="140px" className="object-contain object-left" />
                            </div>
                        </Link>
                        <p style={{
                            color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem',
                            lineHeight: 1.75, maxWidth: '260px', marginBottom: '2rem'
                        }}>
                            Building a whole new meaning for business intelligence — making the world a better place.
                        </p>
                        {/* Socials */}
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            {socials.map(s => (
                                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                                    aria-label={s.label}
                                    style={{
                                        width: '38px', height: '38px', borderRadius: '50%',
                                        background: s.bg, display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', color: '#fff',
                                        transition: 'transform 0.2s, opacity 0.2s', flexShrink: 0,
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.opacity = '0.85' }}
                                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1' }}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Useful links */}
                    <div>
                        <p style={{
                            fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                            letterSpacing: '0.15em', textTransform: 'uppercase',
                            color: '#fff', marginBottom: '1.5rem'
                        }}>Navigation</p>
                        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                            {links.pages.map(l => (
                                <li key={l.href}>
                                    <Link href={l.href} style={{
                                        color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem',
                                        textDecoration: 'none', transition: 'color 0.15s',
                                    }}
                                        onMouseEnter={e => ((e.target as HTMLElement).style.color = '#fff')}
                                        onMouseLeave={e => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)')}>
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Info */}
                    <div>
                        <p style={{
                            fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                            letterSpacing: '0.15em', textTransform: 'uppercase',
                            color: '#fff', marginBottom: '1.5rem'
                        }}>Information</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            {[
                                {
                                    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
                                    text: 'Mon–Fri 8AM–5PM CT',
                                },
                                {
                                    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
                                    text: 'Minnesota, USA',
                                },
                                {
                                    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
                                    text: 'Hello@deltax.solutions',
                                    href: 'mailto:Hello@deltax.solutions',
                                },
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ flexShrink: 0 }}>{item.icon}</span>
                                    {item.href
                                        ? <a href={item.href} style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.15s' }}
                                            onMouseEnter={e => ((e.target as HTMLElement).style.color = '#fff')}
                                            onMouseLeave={e => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)')}>
                                            {item.text}
                                        </a>
                                        : <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>{item.text}</span>
                                    }
                                </div>
                            ))}
                        </div>

                        {/* Legal */}
                        <div style={{ marginTop: '2rem' }}>
                            <p style={{
                                fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                                letterSpacing: '0.15em', textTransform: 'uppercase',
                                color: '#fff', marginBottom: '1rem'
                            }}>Legal</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {links.legal.map(l => (
                                    <Link key={l.href} href={l.href} style={{
                                        color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem',
                                        textDecoration: 'none', transition: 'color 0.15s',
                                    }}
                                        onMouseEnter={e => ((e.target as HTMLElement).style.color = '#fff')}
                                        onMouseLeave={e => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)')}>
                                        {l.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                        © {new Date().getFullYear()} DeltaX Solutions. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

```