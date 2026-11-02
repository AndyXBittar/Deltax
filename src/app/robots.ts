// src/app/robots.ts
import type { MetadataRoute } from 'next'

// Required: with `output: 'export'` this file is turned into a static robots.txt at build
// time, and the build fails without this line.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/'], // the contact-form script, not a page
            },
        ],
        sitemap: 'https://deltax.solutions/sitemap.xml',
    }
}