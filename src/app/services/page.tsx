import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
  title: 'Services — Software Development, UI/UX, CMS & App Development',
  description:
    'DeltaX Solutions offers software development, e-commerce platforms, CMS solutions, UI/UX design, and mobile app development tailored to your business requirements.',
  alternates: { canonical: 'https://deltax.solutions/services' },
  openGraph: {
    title: 'Services | DeltaX Solutions',
    description: 'Full-stack software development, UI/UX design, CMS, and mobile apps.',
    url: 'https://deltax.solutions/services',
  },
}

const services = [
  {
    number: '01',
    title: 'Software Development',
    description:
      'We create cutting-edge software capable of fulfilling your business requirements. With our approach, we can recognize your pain points and build integrated platforms capable of solving them quickly and easily.',
    image: '/images/services/software-dev.jpg',
    imageAlt: 'Software developers writing code on multiple monitors',
    tags: ['Web Apps', 'APIs', 'Microservices', 'Cloud'],
  },
  {
    number: '02',
    title: 'E-commerce Solutions',
    description:
      'We help you build online stores that meet your business requirements — from order management to payment methods, loyalty systems, and shipping & delivery services. We provide the best analytics to track customer behavior and purchasing habits.',
    image: '/images/services/ecommerce.jpg',
    imageAlt: 'E-commerce platform showing product listings and checkout flow',
    tags: ['Order Management', 'Payment Integration', 'Analytics', 'WooCommerce'],
  },
  {
    number: '03',
    title: 'CMS Solutions',
    description:
      'You no longer need to manage static pages manually. We offer dynamic content management systems that handle your content no matter how complex it is, and present it in the easiest way possible.',
    image: '/images/services/cms.jpg',
    imageAlt: 'Content management system dashboard interface',
    tags: ['Headless CMS', 'Custom CMS', 'Content Strategy', 'SEO'],
  },
  {
    number: '04',
    title: 'UI/UX Design',
    description:
      'We concentrate on the user experience, pain points, and problem identification. We perform research and user interviews to clearly grasp user needs. After creating wireframes and prototypes, our creative designers transform them into stunning UIs.',
    image: '/images/services/uiux.jpg',
    imageAlt: 'UI/UX design wireframes and prototypes on a whiteboard',
    tags: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="relative pt-40 pb-20 border-b border-brand-border grid-bg" aria-label="Services header">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(200,169,110,0.05) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="section-container">
          <AnimateIn>
            <nav className="flex items-center gap-2 font-mono text-xs text-brand-muted mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-brand-accent transition-colors">Home</Link>
              <span>/</span>
              <span className="text-brand-accent">Services</span>
            </nav>
            <h1 className="text-display text-6xl md:text-8xl text-brand-light mb-6">
              OUR<br /><span className="text-brand-accent">SERVICES</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
              A wide variety of technical and development solutions that fit your growing business needs — from idea to launch and beyond.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Services list */}
      <section className="section-py" aria-label="Service list">
        <div className="section-container space-y-32">
          {services.map((service, i) => (
            <AnimateIn key={service.title} delay={0.1}>
              <article
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  i % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
                aria-labelledby={`service-title-${i}`}
              >
                {/* Image */}
                <div className={`relative ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div
                    className="relative aspect-video rounded-sm overflow-hidden bg-brand-card border border-brand-border"
                    aria-label={service.imageAlt}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover opacity-75 hover:opacity-90 transition-opacity duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-black/40 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="font-mono text-xs text-brand-accent tracking-widest bg-brand-black/60 px-3 py-1 rounded-sm">
                        {service.number}
                      </span>
                    </div>
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-full h-full border border-brand-accent/15 rounded-sm pointer-events-none" />
                </div>

                {/* Content */}
                <div className={i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <span className="font-mono text-xs text-brand-accent tracking-widest">{service.number} / 04</span>
                  <h2
                    id={`service-title-${i}`}
                    className="text-display text-4xl md:text-5xl text-brand-light mt-4 mb-6 tracking-wider"
                  >
                    {service.title.toUpperCase()}
                  </h2>
                  <p className="text-brand-muted leading-relaxed mb-8">{service.description}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 border border-brand-border font-mono text-xs text-brand-muted rounded-sm hover:border-brand-accent hover:text-brand-accent transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link href="/say-hi" className="btn-primary">
                    Start This Project
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
              </article>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-brand-dark border-t border-brand-border" aria-label="Services call to action">
        <div className="section-container text-center">
          <AnimateIn>
            <h2 className="text-display text-5xl md:text-6xl text-brand-light mb-6">
              WHAT ARE YOU<br /><span className="text-brand-accent">WAITING FOR?</span>
            </h2>
            <p className="text-brand-muted mb-10 max-w-xl mx-auto">
              Put your business on the right track. Let's build something extraordinary together.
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
