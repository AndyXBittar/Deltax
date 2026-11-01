// src/components/layout/Navbar.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/our-way', label: 'Our way' },
    { href: '/about-us', label: 'About us' },
    { href: '/say-hi', label: 'Contact us' },
]

function DarkModeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
    return (
        <button
            onClick={onToggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:opacity-70"
            style={{ color: dark ? '#888888' : '#444444' }}
        >
            {dark ? (
                /* Sun */
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
            ) : (
                /* Moon */
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            )}
        </button>
    )
}

export function Navbar() {
    const [dark, setDark] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const pathname = usePathname()

    // The site is exported with trailing slashes ("/services/"), but the links are
    // written without them ("/services"), so compare with the slash removed.
    // Sub-pages also count (e.g. "/services/web" keeps "Services" highlighted).
    const isActive = (href: string) => {
        const current = (pathname || '/').replace(/\/+$/, '') || '/'
        return href === '/' ? current === '/' : current === href || current.startsWith(href + '/')
    }

    // Init dark mode
    useEffect(() => {
        const stored = localStorage.getItem('theme')
        const sys = window.matchMedia('(prefers-color-scheme: dark)').matches
        const isDark = stored ? stored === 'dark' : sys
        setDark(isDark)
        document.documentElement.classList.toggle('dark', isDark)
    }, [])

    const toggleDark = () => {
        const next = !dark
        setDark(next)
        document.documentElement.classList.toggle('dark', next)
        localStorage.setItem('theme', next ? 'dark' : 'light')
    }

    // Run once on mount too, so a page restored mid-scroll gets the right state
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => { setMobileOpen(false) }, [pathname])

    // Nav text colors depend on light/dark
    const linkColor = dark ? 'rgba(240,237,237,0.75)' : 'rgba(26,26,26,0.65)'
    const linkActive = dark ? '#F0EDED' : '#1A1A1A'

    // Background, blur, border and shadow only appear once the page is scrolled.
    // At the very top the bar is fully transparent.
    const navBg = scrolled
        ? dark ? 'rgba(13,13,13,0.92)' : 'rgba(255,255,255,0.92)'
        : 'transparent'
    const borderColor = scrolled
        ? dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
        : 'transparent'
    const blur = scrolled ? 'blur(14px)' : 'none'
    const shadow = scrolled
        ? dark ? '0 2px 20px rgba(0,0,0,0.4)' : '0 2px 20px rgba(0,0,0,0.08)'
        : 'none'

    return (
        <>
            <header
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
                style={{
                    background: navBg,
                    backdropFilter: blur,
                    WebkitBackdropFilter: blur,
                    borderBottom: `1px solid ${borderColor}`,
                    boxShadow: shadow,
                }}
            >
                {/* Full-width (no max-width cap) so the logo sits near the left
                    edge of the screen; px values control how close. */}
                <nav className="w-full flex items-center justify-between h-[66px] px-4 sm:px-6 lg:px-7">

                    {/* ── Logo — swaps based on dark mode ── */}
                    <Link href="/" className="flex items-center flex-shrink-0" aria-label="DeltaX Solutions — Home">
                        <div style={{ position: 'relative', width: 'clamp(120px, 13vw, 160px)', height: '48px' }}>
                            {/*
                Light mode: logo.png (black bg) — mix-blend-mode: multiply
                  makes the black background vanish against the light navbar.
                Dark mode: logo-dark.png (true transparent PNG) — no blend needed,
                  renders cleanly with white slash + red triangle on dark bg.
              */}
                            {!dark ? (
                                <Image
                                    src="/images/logo.png"
                                    alt="DeltaX Solutions logo"
                                    fill
                                    sizes="160px"
                                    className="object-contain object-left"
                                    style={{ mixBlendMode: 'multiply' }}
                                    priority
                                />
                            ) : (
                                <Image
                                    src="/images/logo-dark.png"
                                    alt="DeltaX Solutions logo"
                                    fill
                                    sizes="160px"
                                    className="object-contain object-left"
                                    priority
                                />
                            )}
                        </div>
                    </Link>

                    {/* ── Desktop links ── */}
                    <ul className="hidden lg:flex items-center gap-7">
                        {navLinks.map((link) => {
                            const active = isActive(link.href)
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="relative text-sm py-1 transition-all duration-200"
                                        style={{
                                            color: active ? linkActive : linkColor,
                                            fontWeight: active ? 600 : 400,
                                        }}
                                    >
                                        {link.label}
                                        {active && (
                                            <motion.span
                                                layoutId="nav-underline"
                                                className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full"
                                                style={{ background: 'var(--color-red)' }}
                                            />
                                        )}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>

                    {/* ── Right controls ── */}
                    <div className="hidden lg:flex items-center gap-2">
                        <DarkModeToggle dark={dark} onToggle={toggleDark} />
                        <Link
                            href="/say-hi"
                            className="btn-primary text-xs px-5 py-2.5"
                        >
                            Get a consultant
                        </Link>
                    </div>

                    {/* ── Mobile controls ── */}
                    <div className="lg:hidden flex items-center gap-1">
                        <DarkModeToggle dark={dark} onToggle={toggleDark} />
                        <button
                            className="flex flex-col gap-1.5 p-2"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                            aria-expanded={mobileOpen}
                        >
                            {[0, 1, 2].map((i) => (
                                <span key={i} className="block h-0.5 transition-all duration-300 rounded-full"
                                    style={{
                                        background: dark ? '#F0EDED' : '#1A1A1A',
                                        width: i === 1 ? '16px' : '24px',
                                        transform: mobileOpen
                                            ? i === 0 ? 'rotate(45deg) translateY(8px)'
                                                : i === 1 ? 'scaleX(0)'
                                                    : 'rotate(-45deg) translateY(-8px)'
                                            : 'none',
                                        opacity: mobileOpen && i === 1 ? 0 : 1,
                                    }}
                                />
                            ))}
                        </button>
                    </div>
                </nav>
            </header>

            {/* ── Mobile full-screen menu ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22 }}
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 lg:hidden"
                        style={{ background: dark ? 'var(--color-bg)' : '#FFFFFF' }}
                    >
                        {/* Logo in mobile menu */}
                        <div style={{ position: 'relative', width: '180px', height: '65px', marginBottom: '4px' }}>
                            <Image
                                src={dark ? '/images/logo-dark.png' : '/images/logo.png'}
                                alt="DeltaX Solutions logo"
                                fill sizes="180px"
                                className="object-contain"
                                style={dark ? undefined : { mixBlendMode: 'multiply' }}
                            />
                        </div>

                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.href}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.07 }}
                            >
                                <Link
                                    href={link.href}
                                    className="text-3xl font-bold tracking-wide transition-colors duration-200"
                                    style={{
                                        fontFamily: 'var(--font-display)',
                                        color: isActive(link.href) ? 'var(--color-red)' : dark ? '#F0EDED' : '#1A1A1A',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38 }}>
                            <Link href="/say-hi" className="btn-primary mt-2">
                                Get a consultant
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}