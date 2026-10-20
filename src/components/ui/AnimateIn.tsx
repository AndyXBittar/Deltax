// src/components/ui/AnimateIn.tsx
'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { ReactNode, CSSProperties } from 'react'

interface AnimateInProps {
    children: ReactNode
    delay?: number
    className?: string
    style?: CSSProperties
    direction?: 'up' | 'left' | 'right' | 'none'
}

export function AnimateIn({
    children,
    delay = 0,
    className = '',
    style,
    direction = 'up',
}: AnimateInProps) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

    const initial = {
        opacity: 0,
        y: direction === 'up' ? 28 : 0,
        x: direction === 'left' ? -28 : direction === 'right' ? 28 : 0,
    }

    return (
        <motion.div
            ref={ref}
            initial={initial}
            animate={inView ? { opacity: 1, y: 0, x: 0 } : initial}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
            style={style}
        >
            {children}
        </motion.div>
    )
}