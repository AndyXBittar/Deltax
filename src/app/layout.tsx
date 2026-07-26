// src/app/layout.tsx
import type { Metadata } from 'next'
import { Playfair_Display, Inter, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

/*
  next/font/google downloads fonts at build time and self-hosts them.
  Zero external network requests, zero layout shift, works perfectly
  with Turbopack in Next 16. Replaces the @import in globals.css.
*/
const playfair = Playfair_Display({
    subsets: ['latin'],
    weight: ['700', '900'],
    style: ['normal', 'italic'],
    variable: '--font-display',
    display: 'swap',
})

const inter = Inter({
    subsets: ['latin'],
    weight: ['300', '400', '500', '600'],
    variable: '--font-body',
    display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['300', '400'],
    variable: '--font-mono',
    display: 'swap',
})

export const metadata: Metadata = {
    metadataBase: new URL('https://deltax.solutions'),
    title: {
        default: 'DeltaX Solutions — Top Web & Mobile Development | Minnesota',
        template: '%s | DeltaX Solutions',
    },
    description:
        'DeltaX Solutions builds cutting-edge web apps, mobile apps, and enterprise software tailored to your business. Based in Minnesota. B2B & B2C software development.',
    keywords: [
        'web development Minnesota',
        'mobile app development',
        'software development company',
        'React development',
        'Next.js agency',
        'UI UX design',
        'CMS solutions',
        'B2B software',
        'enterprise software',
        'DeltaX Solutions',
    ],
    authors: [{ name: 'DeltaX Solutions', url: 'https://deltax.solutions' }],
    creator: 'DeltaX Solutions',
    icons: {
        icon: [{ url: '/images/favicon.png', type: 'image/png' }],
        apple: [{ url: '/images/favicon.png', type: 'image/png' }],
        shortcut: '/images/favicon.png',
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://deltax.solutions',
        siteName: 'DeltaX Solutions',
        title: 'DeltaX Solutions — Top Web & Mobile Development',
        description: "We craft solutions tailored to your company's requirements.",
        images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'DeltaX Solutions' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'DeltaX Solutions — Top Web & Mobile Development',
        description: "We craft solutions tailored to your company's requirements.",
        images: ['/images/og-image.jpg'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    alternates: { canonical: 'https://deltax.solutions' },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DeltaX Solutions',
    url: 'https://deltax.solutions',
    logo: 'https://deltax.solutions/images/favicon.png',
    description: 'DeltaX Solutions builds cutting-edge web apps, mobile apps, and enterprise software.',
    address: { '@type': 'PostalAddress', addressLocality: 'Minnesota', addressCountry: 'US' },
    contactPoint: { '@type': 'ContactPoint', email: 'Hello@deltax.solutions', contactType: 'customer service' },
}

const darkModeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch(e) {}
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            className={`scroll-smooth ${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}
            suppressHydrationWarning
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: darkModeScript }} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body>
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    )
}