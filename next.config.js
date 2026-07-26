// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/avif', 'image/webp'],
        // Declare every quality value used across the project:
        // 75 = Next.js default, 90 = TeamC.avif, 100 = Footer.jpeg
        qualities: [75, 90, 100],
        minimumCacheTTL: 60,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'deltax.solutions',
            },
        ],
    },
    compress: false,
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'X-XSS-Protection', value: '1; mode=block' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                ],
            },
            {
                source: '/images/:file*.mp4',
                headers: [
                    { key: 'Content-Type', value: 'video/mp4' },
                    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
                    { key: 'Accept-Ranges', value: 'bytes' },
                ],
            },
            {
                source: '/images/:file*.avif',
                headers: [
                    { key: 'Content-Type', value: 'image/avif' },
                    { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
                ],
            },
        ]
    },
}

module.exports = nextConfig