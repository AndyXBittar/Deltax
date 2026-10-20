/** @type {import('next').NextConfig} */
const nextConfig = {
    devIndicators: false,
    allowedDevOrigins: ['192.168.137.1'],
    compress: false,
    transpilePackages: ['three'],
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 60,
        remotePatterns: [{ protocol: 'https', hostname: 'deltax.solutions' }],
    },
}

export default nextConfig