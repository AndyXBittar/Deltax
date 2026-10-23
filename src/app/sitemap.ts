// src/app/sitemap.ts
export const dynamic = 'force-static'

import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = '[https://deltax.solutions](https://deltax.solutions)'
    const now = new Date()

    return [
        {
            url: `${baseUrl}/`,
            lastModified: now,
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${baseUrl}/services/`,
            lastModified: now,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/our-way/`,
            lastModified: now,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about-us/`,
            lastModified: now,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/say-hi/`,
            lastModified: now,
            changeFrequency: 'yearly',
            priority: 0.7,
        },
    ]
}