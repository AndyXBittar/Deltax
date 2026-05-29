// src/components/sections/DeltaXHero.tsx
'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LETTERS = ['D', 'e', 'l', 't', 'a', '-', 'x']

export function DeltaXHero() {
    const [phase, setPhase] = useState<'intro' | 'curtain' | 'hero'>('intro')
    const [count, setCount] = useState(0)
    const [curtainH, setCurtainH] = useState(100)
    const [lettersIn, setLettersIn] = useState(false)
    const [subIn, setSubIn] = useState(false)

    // Phase 1 — counter 0→100
    useEffect(() => {
        let n = 0
        const steps = [
            { max: 25, ms: 22 }, { max: 55, ms: 35 },
            { max: 78, ms: 20 }, { max: 93, ms: 55 },
            { max: 100, ms: 14 },
        ]
        let tid: ReturnType<typeof setTimeout>
        const tick = () => {
            n = Math.min(n + 1, 100)
            setCount(n)
            if (n >= 100) { setTimeout(() => setPhase('curtain'), 260); return }
            const ms = steps.find(s => n < s.max)?.ms ?? 20
            tid = setTimeout(tick, ms + Math.random() * ms * 0.3)
        }
        tid = setTimeout(tick, 120)
        return () => clearTimeout(tid)
    }, [])

    // Phase 2 — curtain wipes up
    useEffect(() => {
        if (phase !== 'curtain') return
        let h = 100
        const iv = setInterval(() => {
            h -= 4
            setCurtainH(Math.max(h, 0))
            if (h <= 0) { clearInterval(iv); setPhase('hero') }
        }, 16)
        return () => clearInterval(iv)
    }, [phase])

    // Phase 3 — stagger elements in
    useEffect(() => {
        if (phase !== 'hero') return
        setTimeout(() => setLettersIn(true), 80)
        setTimeout(() => setSubIn(true), 700)
    }, [phase])

    return (
        <div
            className="relative flex flex-col items-center justify-center w-full select-none"
            style={{ paddingLeft: '4vw', paddingRight: '4vw' }}
        >
            {/* Curtain wipe overlay */}
            {phase === 'curtain' && (
                <div aria-hidden="true" style={{
                    position: 'fixed', inset: 0, zIndex: 100,
                    pointerEvents: 'none', display: 'flex',
                    flexDirection: 'column', justifyContent: 'flex-end',
                }}>
                    <div style={{
                        width: '100%', height: `${curtainH}%`,
                        background: 'var(--color-bg)',
                    }} />
                </div>
            )}

            <AnimatePresence mode="wait">

                {/* ── LOADING ── */}
                {phase === 'intro' && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.03 }}
                        transition={{ duration: 0.4 }}
                        className="flex flex-col items-center"
                        aria-live="polite"
                        aria-label={`Loading ${count}%`}
                        style={{ gap: 'clamp(1.5rem, 4vw, 3rem)' }}
                    >
                        {/* Logo mark */}
                        <div style={{ position: 'relative', width: 72, height: 72 }}>
                            <motion.svg width="72" height="72" viewBox="0 0 72 72"
                                style={{ position: 'absolute', inset: 0 }}
                                animate={{ rotate: 360 }}
                                transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
                                aria-hidden="true">
                                <circle cx="36" cy="36" r="32" stroke="var(--color-border)"
                                    strokeWidth="1" fill="none" strokeDasharray="4 6" strokeLinecap="round" />
                            </motion.svg>
                            <motion.svg width="72" height="72" viewBox="0 0 72 72"
                                style={{ position: 'absolute', inset: 0 }}
                                animate={{ rotate: -360 }}
                                transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
                                aria-hidden="true">
                                <circle cx="36" cy="36" r="24" stroke="var(--color-red)"
                                    strokeWidth="1" fill="none" strokeDasharray="2 10"
                                    strokeLinecap="round" opacity="0.4" />
                            </motion.svg>
                            <svg width="72" height="72" viewBox="0 0 72 72"
                                style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
                                <motion.path d="M 36 14 L 58 56 L 14 56 Z"
                                    stroke="var(--color-red)" strokeWidth="1.5"
                                    fill="none" strokeLinecap="round" strokeLinejoin="round"
                                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.0, ease: 'easeInOut', delay: 0.15 }} />
                                <motion.line x1="48" y1="18" x2="30" y2="58"
                                    stroke="var(--color-red)" strokeWidth="2" strokeLinecap="round"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 0.5, ease: 'easeOut', delay: 1.1 }} />
                            </svg>
                        </div>

                        {/* Counter */}
                        <div style={{ position: 'relative' }}>
                            <div aria-hidden="true" style={{
                                position: 'absolute', inset: 0,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(5rem, 14vw, 11rem)',
                                fontWeight: 900, color: 'var(--color-red)',
                                opacity: 0.06, transform: 'scale(1.18)',
                                letterSpacing: '-0.04em',
                            }}>{count}</div>
                            <div style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: 'clamp(4rem, 12vw, 9.5rem)',
                                fontWeight: 300, color: 'var(--color-red)',
                                lineHeight: 1, letterSpacing: '-0.04em', textAlign: 'center',
                            }}>
                                {String(count).padStart(2, '0')}
                                <sup style={{
                                    fontSize: '0.28em', fontWeight: 400, opacity: 0.5,
                                    verticalAlign: 'super', letterSpacing: 0
                                }}>%</sup>
                            </div>
                        </div>

                        {/* Segmented bar */}
                        <div style={{
                            width: 'clamp(200px, 30vw, 360px)',
                            display: 'flex', flexDirection: 'column',
                            gap: '10px', alignItems: 'center',
                        }}>
                            <div style={{ display: 'flex', gap: '4px', width: '100%' }}>
                                {Array.from({ length: 10 }).map((_, i) => {
                                    const filled = count >= (i + 1) * 10
                                    const active = count >= i * 10 && count < (i + 1) * 10
                                    return (
                                        <div key={i} style={{
                                            flex: 1, height: '3px', borderRadius: '2px',
                                            background: filled || active ? 'var(--color-red)' : 'var(--color-border)',
                                            opacity: active ? 0.6 : 1,
                                            transition: 'background 0.15s, opacity 0.15s',
                                        }} />
                                    )
                                })}
                            </div>
                            <motion.p
                                key={count < 30 ? 'a' : count < 65 ? 'b' : count < 90 ? 'c' : 'd'}
                                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25 }}
                                style={{
                                    fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
                                    letterSpacing: '0.22em', color: 'var(--color-muted)',
                                    textTransform: 'uppercase',
                                }}
                            >
                                {count < 30 ? '▸ Initializing systems'
                                    : count < 65 ? '▸ Compiling assets'
                                        : count < 90 ? '▸ Optimizing performance'
                                            : '▸ Ready to launch'}
                            </motion.p>
                        </div>
                    </motion.div>
                )}

                {/* ── HERO ── */}
                {(phase === 'curtain' || phase === 'hero') && (
                    <motion.div
                        key="hero"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center w-full"
                    >
                        {/* BE AN ALPHA */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={lettersIn ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                                display: 'flex', alignItems: 'center',
                                gap: '14px',
                                marginBottom: 'clamp(0.4rem, 1.2vw, 1rem)',
                            }}
                        >
                            <motion.div
                                initial={{ scaleX: 0 }} animate={lettersIn ? { scaleX: 1 } : {}}
                                transition={{ duration: 0.5, delay: 0.65 }}
                                style={{
                                    width: 'clamp(20px, 3vw, 40px)', height: '1px',
                                    background: 'var(--color-red)', opacity: 0.45,
                                    transformOrigin: 'left',
                                }}
                            />
                            <p style={{
                                color: 'var(--color-text)',
                                fontSize: 'clamp(0.85rem, 1.8vw, 1.3rem)',
                                letterSpacing: '0.14em', fontWeight: 400,
                                textTransform: 'uppercase',
                            }}>
                                Be an <strong style={{ fontWeight: 700 }}>ALPHA</strong>
                            </p>
                            <motion.div
                                initial={{ scaleX: 0 }} animate={lettersIn ? { scaleX: 1 } : {}}
                                transition={{ duration: 0.5, delay: 0.65 }}
                                style={{
                                    width: 'clamp(20px, 3vw, 40px)', height: '1px',
                                    background: 'var(--color-red)', opacity: 0.45,
                                    transformOrigin: 'right',
                                }}
                            />
                        </motion.div>

                        {/* Delta-x letters */}
                        <div
                            style={{ position: 'relative', display: 'inline-flex', alignItems: 'baseline' }}
                            aria-label="Delta-x"
                        >
                            {LETTERS.map((l, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, y: 55, rotateX: -80 }}
                                    animate={lettersIn ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                                    transition={{ delay: i * 0.075, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                    className="hero-title"
                                    style={{
                                        display: 'inline-block',
                                        fontStyle: l === 'x' ? 'italic' : 'normal',
                                        marginLeft: l === '-' ? '-0.02em' : undefined,
                                        marginRight: l === '-' ? '-0.02em' : undefined,
                                    }}
                                >
                                    {l}
                                </motion.span>
                            ))}
                        </div>

                        {/* THE DAWN OF AN EXTRAORDINARY ERA — bold & big */}
                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={subIn ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                            style={{
                                marginTop: 'clamp(0.8rem, 2vw, 1.6rem)',
                                fontFamily: 'var(--font-body)',
                                fontWeight: 700,
                                fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                                letterSpacing: '0.22em',
                                color: 'var(--color-text)',
                                textTransform: 'uppercase',
                                opacity: 0.75,
                            }}
                        >
                            The Dawn of an Extraordinary Era
                        </motion.p>
                    </motion.div>
                )}

            </AnimatePresence>
            <span className="sr-only">DeltaX Solutions — Be an ALPHA</span>
        </div>
    )
}