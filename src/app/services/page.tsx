// src/app/services/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
    title: 'Services — Software Development, UI/UX, CMS & App Development',
    description:
        'DeltaX Solutions offers software development, e-commerce platforms, CMS solutions, UI/UX design, and mobile app development tailored to your business requirements.',
    alternates: { canonical: 'https://deltax.solutions/services/' },
    openGraph: {
        title: 'Services | DeltaX Solutions',
        description: 'Full-stack software development, UI/UX design, CMS, and mobile apps.',
        url: 'https://deltax.solutions/services/',
    },
}

const services = [
    {
        number: '01',
        title: 'Software Development',
        description:
            'We create cutting-edge software capable of fulfilling your business requirements. With our approach, we can recognize your pain points and build integrated platforms capable of solving them quickly and easily.',
        image: '/images/Service1.jpg',
        tags: ['Web Apps', 'APIs', 'Microservices', 'Cloud'],
    },
    {
        number: '02',
        title: 'E-commerce Solutions',
        description:
            'We help you build online stores that meet your business requirements — from order management to payment methods, loyalty systems, and shipping & delivery services. We provide the best analytics to track customer behavior and purchasing habits.',
        image: '/images/Service2.jpg',
        tags: ['Order Management', 'Payment Integration', 'Analytics', 'WooCommerce'],
    },
    {
        number: '03',
        title: 'CMS Solutions',
        description:
            'You no longer need to manage static pages manually. We offer dynamic content management systems that handle your content no matter how complex it is, and present it in the easiest way possible.',
        image: '/images/Service3.jpg',
        tags: ['Headless CMS', 'Custom CMS', 'Content Strategy', 'SEO'],
    },
    {
        number: '04',
        title: 'UI/UX Design',
        description:
            'We concentrate on the user experience, pain points, and problem identification. We perform research and user interviews to clearly grasp user needs. After creating wireframes and prototypes, our creative designers transform them into stunning UIs.',
        image: '/images/Huddle.png',
        tags: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    },
]

export default function ServicesPage() {
    return (
        <>
            {/* Header */}
            <section
                className="topo-bg"
                style={{
                    position: 'relative',
                    paddingTop: 'clamp(100px, 14vw, 160px)',
                    paddingBottom: 'clamp(2rem, 5vw, 4rem)',
                    borderBottom: '1px solid var(--color-border)',
                }}
            >
                <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
                    <AnimateIn>
                        <h1
                            style={{
                                fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 6rem)',
                                fontWeight: 900, color: 'var(--color-text)', lineHeight: 1, marginBottom: '1rem',
                            }}
                        >
                            Our <span style={{ color: 'var(--color-red)' }}>Services.</span>
                        </h1>
                        <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', maxWidth: '520px', lineHeight: 1.6 }}>
                            A wide variety of technical and development solutions that fit your growing business needs — from idea to launch and beyond.
                        </p>
                    </AnimateIn>
                </div>
            </section>

            {/* Services list */}
            <section aria-label="Service list">
                {services.map((service, i) => (
                    <div
                        key={service.title}
                        style={{
                            borderBottom: '1px solid var(--color-border)',
                            padding: 'clamp(4rem, 8vw, 7rem) 0',
                            background: i % 2 === 1 ? 'var(--color-surface)' : 'var(--color-bg)',
                        }}
                    >
                        <div className="section-container">
                            <AnimateIn>
                                <article
                                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
                                    aria-labelledby={`service-title-${i}`}
                                >
                                    {/* Image */}
                                    <div className={i % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}>
                                        <div
                                            className="relative overflow-hidden rounded-2xl"
                                            style={{ aspectRatio: '4 / 3', border: '1px solid var(--color-border)' }}
                                        >
                                            <Image
                                                src={service.image}
                                                alt={`${service.title} — DeltaX Solutions`}
                                                fill
                                                sizes="(max-width: 1024px) 100vw, 50vw"
                                                className="object-cover"
                                            />
                                            <div
                                                aria-hidden="true"
                                                style={{
                                                    position: 'absolute', inset: 0,
                                                    background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 45%)',
                                                }}
                                            />
                                            <span
                                                style={{
                                                    position: 'absolute', top: '1.25rem', left: '1.25rem',
                                                    fontFamily: 'var(--font-display)', fontSize: '2.25rem', fontWeight: 900,
                                                    color: '#fff', opacity: 0.9, lineHeight: 1,
                                                    textShadow: '0 2px 12px rgba(0,0,0,0.4)',
                                                }}
                                            >
                                                {service.number}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Copy */}
                                    <div className={`flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                                        <span className="tag mb-5 block">{service.number} / 04</span>
                                        <h2
                                            id={`service-title-${i}`}
                                            style={{
                                                fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                                                fontWeight: 700, color: 'var(--color-text)', lineHeight: 1.1,
                                                letterSpacing: '-0.02em', marginBottom: '1.25rem',
                                            }}
                                        >
                                            {service.title}
                                        </h2>
                                        <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                                            {service.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {service.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full"
                                                    style={{
                                                        padding: '6px 14px', border: '1px solid var(--color-border)',
                                                        fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                                                        color: 'var(--color-muted)', letterSpacing: '0.06em',
                                                    }}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <Link href="/say-hi" className="btn-primary" style={{ width: 'fit-content' }}>
                                            Start This Project
                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                                <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Link>
                                    </div>
                                </article>
                            </AnimateIn>
                        </div>
                    </div>
                ))}
            </section>

            {/* CTA */}
            <section className="section-py text-center" aria-label="Services call to action">
                <div className="section-container">
                    <AnimateIn>
                        <h2
                            style={{
                                fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                                fontWeight: 900, color: 'var(--color-text)', lineHeight: 1.05,
                                letterSpacing: '-0.02em', marginBottom: '1.5rem',
                            }}
                        >
                            What Are You <span style={{ color: 'var(--color-red)' }}>Waiting For?</span>
                        </h2>
                        <p style={{ color: 'var(--color-muted)', maxWidth: '460px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
                            Put your business on the right track. Let&apos;s build something extraordinary together.
                        </p>
                        <Link href="/say-hi" className="btn-primary text-base px-10 py-4">
                            Get Started
                        </Link>
                    </AnimateIn>
                </div>
            </section>
        </>
    )
}