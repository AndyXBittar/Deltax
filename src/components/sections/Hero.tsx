'use client'

// src/components/sections/Hero.tsx
//
// Below 1024px (phones / tablets): a stacked layout. The navbar sits on a
// plain theme-colored area, the video fills the full width of the screen at
// its true aspect ratio (nothing cropped), and the tagline / wordmark /
// buttons sit underneath it.
//
// 1024px and up: the full-bleed video with the text overlaid.
//
// The DeltaX.mp4 frame has black letterbox bars baked in along its top and
// bottom edges. On wide screens `object-fit: cover` crops them away, but on
// phones and narrow windows they show up. On load we inspect a frame, measure
// both bars and clip them, so the video adapts without being re-exported.
// (If the bars are ever removed from the file, nothing is clipped.)
// All layout rules live in globals.css, in the ".hero*" block.

import { useEffect, useRef, useState } from 'react'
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

// A row counts as a letterbox bar when it is uniformly near-black.
const BAR_AVG_LUMA = 14       // average brightness (0-255) of the row
const BAR_MAX_LUMA = 48       // no single pixel in the row brighter than this
const MAX_BAR = 0.2           // never clip more than 20% of the height per side
const MAX_ATTEMPTS = 15       // frames we are willing to inspect

type VideoLayout = {
    ratio: string   // aspect ratio of the picture once the bars are removed
    top: number     // fraction of the frame height that is a black bar at the top
    bottom: number  // ...and at the bottom
    edge: [string, string, string] | null  // sky colors along the picture's top edge (left / centre / right)
}

export function Hero() {
    const videoRef = useRef<HTMLVideoElement>(null)

    const [layout, setLayout] = useState<VideoLayout>({
        ratio: '16 / 9',
        top: 0,
        bottom: 0,
        edge: null,
    })

    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        let done = false
        let attempts = 0

        const measure = () => {
            if (done || attempts >= MAX_ATTEMPTS) return
            if (video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) return

            attempts += 1

            const width = 320
            const height = Math.max(1, Math.round((width * video.videoHeight) / video.videoWidth))
            const canvas = document.createElement('canvas')
            canvas.width = width
            canvas.height = height
            const ctx = canvas.getContext('2d', { willReadFrequently: true })
            if (!ctx) return

            let topRows = 0
            let bottomRows = 0
            let allDark = false
            let pixels: Uint8ClampedArray | null = null

            try {
                ctx.drawImage(video, 0, 0, width, height)
                const { data } = ctx.getImageData(0, 0, width, height)
                pixels = data

                const isBarRow = (row: number) => {
                    let sum = 0
                    let max = 0
                    for (let col = 0; col < width; col++) {
                        const i = (row * width + col) * 4
                        const luma = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]
                        sum += luma
                        if (luma > max) max = luma
                    }
                    return sum / width <= BAR_AVG_LUMA && max <= BAR_MAX_LUMA
                }

                while (topRows < height && isBarRow(topRows)) topRows += 1
                allDark = topRows >= height
                if (!allDark) {
                    while (bottomRows < height - topRows && isBarRow(height - 1 - bottomRows)) bottomRows += 1
                }
            } catch {
                // Frame could not be read; keep the safe defaults.
                done = true
                return
            }

            // If most of the frame is black the video is probably still fading in,
            // so look again on a later frame instead of trusting this one.
            if (allDark || topRows + bottomRows >= height * 0.5) return

            done = true

            // Two extra rows of margin hide the soft edge of each bar.
            const top = topRows > 0 ? Math.min((topRows + 2) / height, MAX_BAR) : 0
            const bottom = bottomRows > 0 ? Math.min((bottomRows + 2) / height, MAX_BAR) : 0
            const visibleHeight = video.videoHeight * (1 - top - bottom)

            // Average color of a few rows just inside the picture's top edge, in three
            // horizontal slices. The area behind the navbar is painted with these so it
            // continues the video's sky instead of looking like a flat white/black strip.
            let edge: [string, string, string] | null = null
            if (pixels) {
                const data = pixels
                const startRow = Math.min(topRows + 4, height - 1)
                const endRow = Math.min(startRow + 3, height)
                const slice = (x0: number, x1: number) => {
                    let r = 0
                    let g = 0
                    let b = 0
                    let n = 0
                    for (let row = startRow; row < endRow; row++) {
                        for (let col = x0; col < x1; col++) {
                            const i = (row * width + col) * 4
                            r += data[i]
                            g += data[i + 1]
                            b += data[i + 2]
                            n += 1
                        }
                    }
                    return n > 0
                        ? `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`
                        : 'transparent'
                }
                const third = Math.floor(width / 3)
                edge = [slice(0, third), slice(third, third * 2), slice(third * 2, width)]
            }

            setLayout({
                ratio: `${video.videoWidth} / ${visibleHeight.toFixed(2)}`,
                top,
                bottom,
                edge,
            })
        }

        video.addEventListener('loadeddata', measure)
        video.addEventListener('timeupdate', measure)
        measure()

        return () => {
            video.removeEventListener('loadeddata', measure)
            video.removeEventListener('timeupdate', measure)
        }
    }, [])

    return (
        <section
            aria-label="Hero"
            className="hero"
            style={
                {
                    '--video-ratio': layout.ratio,
                    '--trim-top': layout.top,
                    '--trim-bottom': layout.bottom,
                    ...(layout.edge
                        ? {
                              '--edge-l': layout.edge[0],
                              '--edge-c': layout.edge[1],
                              '--edge-r': layout.edge[2],
                          }
                        : {}),
                } as React.CSSProperties
            }
        >
            {/* On small screens this wrapper paints the sky-colored area behind the navbar;
                on large screens it disappears (display: contents) */}
            <div className="hero-top">
            <div className="hero-media">
                {/* No `loop` — plays once on page load/reload, then holds its last frame */}
                <video
                    ref={videoRef}
                    className="hero-video"
                    autoPlay
                    muted
                    playsInline
                    aria-hidden="true"
                >
                    <source src="/images/DeltaX.mp4" type="video/mp4" />
                </video>
            </div>
            </div>

            {/* Readability gradient, large screens only (the text sits over the video there) */}
            <div className="hero-shade" aria-hidden="true" />

            <motion.div
                className="hero-content"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.p variants={riseVariants} className="hero-eyebrow">
                    The Dawn of an Extraordinary Era
                </motion.p>

                <motion.h1 variants={riseVariants} className="hero-wordmark">
                    Delta<span style={{ color: 'var(--color-red)' }}>X</span>
                </motion.h1>

                <motion.p variants={riseVariants} className="hero-sub">
                    Solutions
                </motion.p>

                <motion.div variants={riseVariants} className="hero-actions">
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