// src/components/sections/SmokeHero.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/*
  SMOKE ANIMATION STRATEGY
  ─────────────────────────
  The woman's flare tip sits at roughly 38% from left, 42% from top
  of the image (in a 16/9 viewport).

  We draw SVG paths that match the smoke shapes in the photo:
  1. Triangle / delta logo — starts at flare tip, rises up-left,
     forms the triangle outline, then the slash through it
  2. "DeltaX" lettering — flows right from the triangle,
     each letter's outline drawn as a continuous path

  Each path uses:
  - strokeDasharray = pathLength
  - strokeDashoffset animates from pathLength → 0 (draws in)
  - stroke is a warm red matching the smoke (#C0392B → #E74C3C)
  - strokeWidth varies (thicker = more smoke-like) + filter: blur(2px)
    to simulate smoke diffusion
  - Multiple layered copies slightly offset for depth

  Timing: triangle draws first (0–2.5s), then letters flow in (2s–6s)
*/

const SMOKE_COLOR_OUTER = '#B22222'
const SMOKE_COLOR_INNER = '#E84040'

function SmokePath({
    d,
    delay,
    duration,
    strokeWidth,
    blur,
    color,
    opacity,
}: {
    d: string
    delay: number
    duration: number
    strokeWidth: number
    blur: number
    color: string
    opacity: number
}) {
    const pathRef = useRef<SVGPathElement>(null)
    const [length, setLength] = useState(2000)

    useEffect(() => {
        if (pathRef.current) {
            const l = pathRef.current.getTotalLength()
            setLength(l)
        }
    }, [d])

    return (
        <motion.path
            ref={pathRef}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={opacity}
            style={{
                filter: `blur(${blur}px)`,
                strokeDasharray: length,
                strokeDashoffset: length,
            }}
            animate={{ strokeDashoffset: 0 }}
            transition={{
                delay,
                duration,
                ease: [0.25, 0.1, 0.25, 1],
            }}
        />
    )
}

export function SmokeHero() {
    const prefersReduced = useReducedMotion()

    /*
      All paths are defined in a 1000×562 viewBox (16:9).
      The flare tip is at approximately (378, 237).
  
      DELTA TRIANGLE (matches photo):
      - Peak:        (310, 100)
      - Left base:   (215, 285)
      - Right base:  (405, 285)
      - Slash start: (370, 120)
      - Slash end:   (260, 285)
  
      LETTERS (flow right from ~x=420):
      Each letter is traced as a single stroke path for the smoke effect.
      Letters sit at y-baseline ~285, cap-height ~100
    */

    // Flare tip origin
    const FX = 378
    const FY = 237

    // Triangle outline — starts at flare tip, rises to peak, sweeps around
    const trianglePath = `
    M ${FX} ${FY}
    C ${FX - 10} ${FY - 20}, ${FX - 20} ${FY - 50}, ${FX - 30} ${FY - 80}
    C ${FX - 40} ${FY - 110}, ${FX - 50} ${FY - 130}, 310 100
    C 290 110, 265 130, 248 160
    C 232 185, 220 215, 215 245
    L 405 245
    C 400 245, 390 245, 378 245
    C 370 243, 360 240, ${FX} ${FY}
  `

    // Slash through triangle
    const slashPath = `
    M 368 118
    C 362 128, 350 150, 338 175
    C 326 200, 312 228, 300 255
    L 272 255
  `

    // D
    const letterD = `
    M 440 245
    L 440 105
    C 460 105, 490 108, 505 125
    C 520 142, 522 175, 520 200
    C 518 225, 508 245, 490 250
    C 475 254, 455 252, 440 250
    L 440 245
  `

    // e
    const letterE = `
    M 538 200
    C 538 195, 540 185, 548 178
    C 558 170, 572 168, 585 172
    C 598 176, 608 188, 608 200
    L 535 200
    C 534 210, 537 225, 548 232
    C 558 238, 574 237, 585 230
  `

    // l
    const letterL = `M 625 105 L 625 252`

    // t
    const letterT = `
    M 645 155 L 680 155
    M 662 140 L 662 252
  `

    // a
    const letterA = `
    M 740 175
    C 735 170, 720 165, 708 170
    C 696 175, 690 190, 690 205
    C 690 220, 698 238, 712 245
    C 726 252, 742 250, 750 242
    C 755 237, 756 228, 756 218
    L 756 175
    C 756 185, 756 215, 756 252
  `

    // X
    const letterX = `
    M 778 170 L 835 252
    M 835 170 L 778 252
  `

    // Smoke wisps — organic curling tendrils around the letters
    const wisp1 = `M 450 180 C 460 160, 490 155, 510 170 C 530 185, 525 210, 510 220`
    const wisp2 = `M 620 130 C 640 120, 660 125, 670 140 C 678 155, 672 175, 658 180`
    const wisp3 = `M 700 160 C 720 145, 750 148, 760 165 C 768 178, 762 200, 748 208`
    const wisp4 = `M 530 240 C 550 255, 580 258, 600 248 C 615 240, 618 225, 610 215`
    const wisp5 = `M 310 80 C 320 65, 340 58, 355 65 C 368 72, 372 88, 365 100`

    if (prefersReduced) {
        // Static version — just show the completed smoke shapes
        return null
    }

    return (
        <svg
            viewBox="0 0 1000 562"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                zIndex: 2,
                pointerEvents: 'none',
                overflow: 'visible',
            }}
        >
            <defs>
                {/* Smoke glow filter */}
                <filter id="smokeGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="smokeBlur" x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur stdDeviation="1.5" />
                </filter>
            </defs>

            {/* ── LAYER 1: Outer glow / thick smoke ── */}
            <g filter="url(#smokeGlow)">
                {/* Triangle outer */}
                <SmokePath d={trianglePath} delay={0.2} duration={2.2} strokeWidth={14} blur={4} color={SMOKE_COLOR_OUTER} opacity={0.5} />
                {/* Letters outer */}
                <SmokePath d={letterD} delay={2.0} duration={1.0} strokeWidth={16} blur={5} color={SMOKE_COLOR_OUTER} opacity={0.45} />
                <SmokePath d={letterE} delay={2.6} duration={0.8} strokeWidth={14} blur={5} color={SMOKE_COLOR_OUTER} opacity={0.45} />
                <SmokePath d={letterL} delay={3.0} duration={0.5} strokeWidth={14} blur={5} color={SMOKE_COLOR_OUTER} opacity={0.45} />
                <SmokePath d={letterT} delay={3.3} duration={0.6} strokeWidth={14} blur={5} color={SMOKE_COLOR_OUTER} opacity={0.45} />
                <SmokePath d={letterA} delay={3.7} duration={0.9} strokeWidth={14} blur={5} color={SMOKE_COLOR_OUTER} opacity={0.45} />
                <SmokePath d={letterX} delay={4.3} duration={0.7} strokeWidth={16} blur={5} color={SMOKE_COLOR_OUTER} opacity={0.45} />
            </g>

            {/* ── LAYER 2: Core smoke line ── */}
            <g>
                {/* Triangle core */}
                <SmokePath d={trianglePath} delay={0.3} duration={2.0} strokeWidth={5} blur={1} color={SMOKE_COLOR_INNER} opacity={0.85} />
                {/* Slash */}
                <SmokePath d={slashPath} delay={1.8} duration={0.8} strokeWidth={5} blur={1} color={SMOKE_COLOR_INNER} opacity={0.85} />
                {/* Letters core */}
                <SmokePath d={letterD} delay={2.1} duration={0.9} strokeWidth={6} blur={1} color={SMOKE_COLOR_INNER} opacity={0.9} />
                <SmokePath d={letterE} delay={2.7} duration={0.7} strokeWidth={5} blur={1} color={SMOKE_COLOR_INNER} opacity={0.9} />
                <SmokePath d={letterL} delay={3.1} duration={0.45} strokeWidth={5} blur={1} color={SMOKE_COLOR_INNER} opacity={0.9} />
                <SmokePath d={letterT} delay={3.4} duration={0.55} strokeWidth={5} blur={1} color={SMOKE_COLOR_INNER} opacity={0.9} />
                <SmokePath d={letterA} delay={3.8} duration={0.8} strokeWidth={5} blur={1} color={SMOKE_COLOR_INNER} opacity={0.9} />
                <SmokePath d={letterX} delay={4.4} duration={0.65} strokeWidth={6} blur={1} color={SMOKE_COLOR_INNER} opacity={0.9} />
            </g>

            {/* ── LAYER 3: Organic wisps ── */}
            <g filter="url(#smokeBlur)" opacity={0.55}>
                <SmokePath d={wisp1} delay={2.4} duration={0.9} strokeWidth={8} blur={3} color={SMOKE_COLOR_OUTER} opacity={0.6} />
                <SmokePath d={wisp2} delay={3.2} duration={0.7} strokeWidth={7} blur={3} color={SMOKE_COLOR_OUTER} opacity={0.5} />
                <SmokePath d={wisp3} delay={4.0} duration={0.8} strokeWidth={7} blur={3} color={SMOKE_COLOR_OUTER} opacity={0.5} />
                <SmokePath d={wisp4} delay={3.5} duration={0.8} strokeWidth={6} blur={2} color={SMOKE_COLOR_OUTER} opacity={0.4} />
                <SmokePath d={wisp5} delay={0.8} duration={0.7} strokeWidth={8} blur={3} color={SMOKE_COLOR_OUTER} opacity={0.5} />
            </g>

            {/* ── Rising smoke particles from flare tip ── */}
            {[0, 0.3, 0.6, 0.9, 1.2].map((d, i) => (
                <motion.circle
                    key={i}
                    cx={FX + (i % 2 === 0 ? 2 : -3)}
                    cy={FY}
                    r={3 + i}
                    fill={SMOKE_COLOR_INNER}
                    opacity={0}
                    filter="url(#smokeGlow)"
                    animate={{
                        cy: [FY, FY - 30, FY - 70],
                        opacity: [0, 0.6, 0],
                        r: [2, 5 + i, 10 + i],
                    }}
                    transition={{
                        delay: d,
                        duration: 1.8,
                        repeat: 3,
                        repeatDelay: 0.2,
                        ease: 'easeOut',
                    }}
                />
            ))}
        </svg>
    )
}