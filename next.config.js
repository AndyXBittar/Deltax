// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
    // Build a fully static site into the /out folder. That folder is what
    // gets uploaded to Hostinger's public_html (no Node.js server needed).
    output: 'export',

    // Each page becomes /page/index.html, so Apache serves clean URLs
    // (/services/) with no rewrite rules needed.
    trailingSlash: true,

    devIndicators: false,
    allowedDevOrigins: ['192.168.137.1'],

    images: {
        // Next's image optimizer needs a server, so it is turned off for a
        // static export. Images are served exactly as they sit in
        // public/images, so keep those files compressed.
        unoptimized: true,
    },

    // NOTE: headers() is not supported with a static export. The security
    // and caching headers now live in public/.htaccess instead.
}

module.exports = nextConfig