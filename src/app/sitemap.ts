// src/app/sitemap.ts
import type { MetadataRoute } from 'next'

// Required: with `output: 'export'` this file is turned into a static sitemap.xml at build
// time, and the build fails without this line.
export const dynamic = 'force-static'

const siteUrl = 'https://deltax.solutions'

// Every page that exists on the site. Trailing slashes match the exported URLs
// (next.config.js has `trailingSlash: true`) and the canonical tags on each page.
// Add a line here whenever you add a page.
const routes = ['/', '/services/', '/our-way/', '/about-us/', '/say-hi/', '/career/', '/privacy-policy/']

export default function sitemap(): MetadataRoute.Sitemap {
    return routes.map((route) => ({
        url: `${siteUrl}${route}`,
        priority: route === '/' ? 1 : 0.8,
    }))
}