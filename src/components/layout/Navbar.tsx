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
    { href: '/our-way', label: 'Our Way' },
    { href: '/about-us', label: 'About Us' },
    { href: '/say-hi', label: 'Contact Us' },
]

function DarkModeToggle({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
    return (
        <button
            onClick={onToggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
                width: '36px', height: '36px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: 'var(--text-3)',
            }}
        >
            {dark ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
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
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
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

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 24)
        window.addEventListener('scroll', fn, { passive: true })
        return () => window.removeEventListener('scroll', fn)
    }, [])

    useEffect(() => { setMobileOpen(false) }, [pathname])

    return (
        <>
            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
                transition: 'background 0.3s, box-shadow 0.3s',
                background: scrolled ? 'var(--nav-bg)' : 'transparent',
                backdropFilter: scrolled ? 'blur(16px)' : 'none',
                WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
                boxShadow: scrolled ? '0 1px 32px rgba(0,0,0,0.06)' : 'none',
            }}>
                <nav className="wrap" style={{
                    height: '68px', display: 'flex',
                    alignItems: 'center', justifyContent: 'space-between',
                }}>

                    {/* Logo */}
                    <Link href="/" aria-label="DeltaX Solutions"
                        style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
                        <div style={{ position: 'relative', width: '130px', height: '46px' }}>
                            <Image
                                src={dark ? '/images/logo-dark.png' : '/images/logo.png'}
                                alt="DeltaX Solutions"
                                fill
                                sizes="130px"
                                className="object-contain object-left"
                                style={{ mixBlendMode: dark ? 'normal' : 'multiply' }}
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <ul
                        className="hidden lg:flex"
                        style={{
                            alignItems: 'center', gap: '2.5rem',
                            listStyle: 'none', margin: 0, padding: 0,
                        }}
                    >
                        {navLinks.map(link => {
                            const active = pathname === link.href
                            return (
                                <li key={link.href}>
                                    <Link href={link.href} style={{
                                        position: 'relative',
                                        fontSize: '0.875rem',
                                        fontWeight: active ? 600 : 400,
                                        color: active ? 'var(--text)' : 'var(--text-3)',
                                        textDecoration: 'none',
                                        transition: 'color 0.15s',
                                        paddingBottom: '4px',
                                    }}>
                                        {link.label}
                                        {active && (
                                            <motion.span
                                                layoutId="nav-line"
                                                style={{
                                                    position: 'absolute', bottom: 0, left: 0, right: 0,
                                                    height: '1.5px', background: 'var(--red)', borderRadius: '1px',
                                                }}
                                            />
                                        )}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>

                    {/* Right controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <DarkModeToggle dark={dark} onToggle={toggleDark} />

                        {/* CTA */}
                        <Link
                            href="/say-hi"
                            className="btn-primary hidden lg:inline-flex"
                            style={{ fontSize: '0.8rem', padding: '0.6rem 1.25rem' }}
                        >
                            Get a Consultant
                        </Link>

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                            aria-expanded={mobileOpen}
                            className="lg:hidden"
                            style={{
                                display: 'flex', flexDirection: 'column', gap: '5px',
                                padding: '8px', background: 'none', border: 'none', cursor: 'pointer',
                            }}
                        >
                            {[0, 1, 2].map(i => (
                                <span key={i} style={{
                                    display: 'block', height: '1.5px', borderRadius: '2px',
                                    background: 'var(--text)',
                                    width: i === 1 ? '14px' : '22px',
                                    transition: 'all 0.25s',
                                    transform: mobileOpen
                                        ? i === 0 ? 'rotate(45deg) translateY(9px)'
                                            : i === 1 ? 'scaleX(0)'
                                                : 'rotate(-45deg) translateY(-9px)'
                                        : 'none',
                                    opacity: mobileOpen && i === 1 ? 0 : 1,
                                }} />
                            ))}
                        </button>
                    </div>
                </nav>
            </header>

            { }
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="lg:hidden"
                        style={{
                            position: 'fixed', inset: 0, zIndex: 40,
                            background: 'var(--bg)',
                            display: 'flex', flexDirection: 'column',
                            alignItems: 'center', justifyContent: 'center', gap: '2rem',
                        }}
                    >
                        <div style={{ position: 'relative', width: '160px', height: '58px', marginBottom: '1rem' }}>
                            <Image
                                src={dark ? '/images/logo-dark.png' : '/images/logo.png'}
                                alt="DeltaX Solutions"
                                fill sizes="160px"
                                className="object-contain"
                                style={{ mixBlendMode: dark ? 'normal' : 'multiply' }}
                            />
                        </div>

                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.href}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }}
                            >
                                <Link href={link.href} style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'clamp(2rem,6vw,3rem)',
                                    fontWeight: 700,
                                    color: pathname === link.href ? 'var(--red)' : 'var(--text)',
                                    textDecoration: 'none',
                                    letterSpacing: '-0.02em',
                                }}>
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}

                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
                            <Link href="/say-hi" className="btn-primary" style={{ marginTop: '0.5rem' }}>
                                Get a Consultant
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}