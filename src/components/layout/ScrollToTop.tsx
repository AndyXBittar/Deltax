// src/components/layout/ScrollToTop.tsx
'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/*
  Forces every page navigation to start at the top of the new page.

  html { scroll-behavior: smooth } is great for in-page anchors, but it also
  makes the browser *animate* Next.js's scroll-to-top on route change, and
  that animation can be interrupted, leaving the new page part-way down.
  Here we switch smooth scrolling off for just this one jump, scroll
  instantly, then restore whatever the stylesheet had set.
*/
export function ScrollToTop() {
    const pathname = usePathname()

    useEffect(() => {
        const html = document.documentElement
        const previous = html.style.scrollBehavior
        html.style.scrollBehavior = 'auto'
        window.scrollTo(0, 0)
        html.style.scrollBehavior = previous
    }, [pathname])

    return null
}