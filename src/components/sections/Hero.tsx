'use client'

// src/components/sections/Hero.tsx
//
// Extracted from the homepage's inline hero section. Keeps the real
// DeltaX wordmark, tagline, and CTAs exactly as they exist in
// production, layered over the same background video. Adds an entrance
// stagger and a magnetic + glowing hover treatment on the primary CTA.
// (No 3D terrain mesh, no floating stats panel — removed per feedback.)

import { useRef } from 'react'
import Link from 'next/link'
import {
    motion,
    useMotionValue,
    useSpring,
} from 'framer-motion'
import type { Variants } from 'framer-motion'

const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
}

const riseVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
}

function MagneticLink({
    href,
    className,
    style,
    children,
}: {
    href: string
    className: string
    style?: React.CSSProperties
    children: React.ReactNode
}) {
    const ref = useRef<HTMLAnchorElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, { stiffness: 200, damping: 16, mass: 0.4 })
    const springY = useSpring(y, { stiffness: 200, damping: 16, mass: 0.4 })

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const bounds = ref.current?.getBoundingClientRect()
        if (!bounds) return
        x.set((e.clientX - (bounds.left + bounds.width / 2)) * 0.25)
        y.set((e.clientY - (bounds.top + bounds.height / 2)) * 0.3)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.span style={{ x: springX, y: springY, display: 'inline-flex' }}>
            <Link
                ref={ref}
                href={href}
                className={className}
                style={style}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {children}
            </Link>
        </motion.span>
    )
}

export function Hero() {
    return (
        <section
            aria-label="Hero"
            style={{
                position: 'relative',
                width: '100%',
                height: '100vh',
                minHeight: '560px',
                overflow: 'hidden',
                background: '#000',
            }}
        >
            {/* No `loop` — plays once on page load/reload, then holds its last frame */}
            <video
                autoPlay
                muted
                playsInline
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center center',
                    display: 'block',
                    zIndex: 0,
                }}
            >
                <source src="/images/DeltaX.mp4" type="video/mp4" />
            </video>

            {/* Dark overlay so the tagline/wordmark/CTAs stay readable over the video */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    background:
                        'linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.22) 55%, rgba(0,0,0,0.68) 100%)',
                }}
            />

            {/* Bottom-anchored tagline + wordmark + CTAs — same content and position as before */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                style={{
                    position: 'absolute',
                    bottom: 'clamp(2rem, 6vw, 4rem)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: '0 1.5rem',
                    width: '100%',
                }}
            >
                <motion.p
                    variants={riseVariants}
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'clamp(0.65rem, 1.1vw, 0.85rem)',
                        letterSpacing: '0.28em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.85)',
                        marginBottom: '0.75rem',
                        textShadow: '0 1px 6px rgba(0,0,0,0.6)',
                    }}
                >
                    The Dawn of an Extraordinary Era
                </motion.p>

                <motion.h1
                    variants={riseVariants}
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(2.4rem, 6vw, 5rem)',
                        fontWeight: 900,
                        color: '#FFFFFF',
                        lineHeight: 1,
                        textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                        marginBottom: '0.2rem',
                    }}
                >
                    Delta<span style={{ color: 'var(--color-red)' }}>X</span>
                </motion.h1>

                <motion.p
                    variants={riseVariants}
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'clamp(0.55rem, 0.8vw, 0.7rem)',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.55)',
                        marginBottom: '1.75rem',
                        textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                    }}
                >
                    Solutions
                </motion.p>

                <motion.div
                    variants={riseVariants}
                    style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
                >
                    <MagneticLink
                        href="/say-hi"
                        className="btn-primary btn-glow"
                        style={{ fontSize: '0.95rem', padding: '0.85rem 2rem' }}
                    >
                        Get a Consultant →
                    </MagneticLink>
                    <MagneticLink href="/services" className="btn-hero-outline">
                        Our Services
                    </MagneticLink>
                </motion.div>
            </motion.div>
        </section>
    )
}