import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
  title: 'About Us — Software Development Company Since 2018 | DeltaX Solutions',
  description:
    'DeltaX Solutions was established in 2018 with a mission to build extraordinary web experiences. Learn about our team, history, and mission in Minnesota.',
  alternates: { canonical: 'https://deltax.solutions/about-us' },
  openGraph: {
    title: 'About Us | DeltaX Solutions',
    description: 'DeltaX Solutions — established 2018, building world-class software from Minnesota.',
    url: 'https://deltax.solutions/about-us',
  },
}

const milestones = [
  { year: '2018', event: 'Founded in Minnesota by a close-knit family of developers.' },
  { year: '2019', event: 'Launched our first enterprise ERP platform for a regional B2B client.' },
  { year: '2020', event: 'Expanded to mobile app development; iOS and Android capabilities added.' },
  { year: '2021', event: 'Grew team and launched UI/UX design practice.' },
  { year: '2022', event: 'Delivered 30+ projects across e-commerce, SaaS, and enterprise software.' },
  { year: '2023', event: 'Adopted Next.js and modern cloud architecture as core stack.' },
  { year: '2024', event: 'Serving B2B & B2C clients internationally from our Minnesota base.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-20 border-b border-brand-border grid-bg" aria-label="About us header">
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
              <span className="text-brand-accent">About Us</span>
            </nav>
            <span className="tag mb-4 block">Established in 2018</span>
            <h1 className="text-display text-6xl md:text-8xl text-brand-light mb-6">
              ABOUT<br /><span className="text-brand-accent">US</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
              We design and develop world-class solutions — one exceptional project at a time.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Story */}
      <section className="section-py" aria-label="Our story">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <AnimateIn direction="left">
              <span className="tag mb-4 block">Unlimited Possibilities</span>
              <h2 className="text-display text-5xl text-brand-light mb-8 leading-tight">
                DEVELOPING SOLUTIONS THAT<br />
                <span className="text-brand-accent">REDEFINE YOUR WORKFLOW</span>
              </h2>
              <div className="space-y-5 text-brand-muted leading-relaxed">
                <p>
                  In the beginning, a close-knit family of developers set out with a simple mission: to create extraordinary web experiences. What started as a small endeavor soon blossomed into a vibrant team of experts, united by a passion for innovation.
                </p>
                <p>
                  As we grew, so did our impact. Today, we're not just a web development company — we're a trailblazer in reshaping the tech industry. Our journey has been fueled by collaboration, creativity, and a dedication to our clients' visions.
                </p>
                <p>
                  From humble beginnings to groundbreaking achievements, our values remain unchanged. We're still that family of developers, driven by the same enthusiasm that started it all.
                </p>
              </div>
              <div className="flex gap-4 mt-10">
                <Link href="/say-hi" className="btn-primary">Contact Us</Link>
                <Link href="/services" className="btn-outline">Our Services</Link>
              </div>
            </AnimateIn>

            <AnimateIn direction="right">
              {/* Image */}
              <div
                className="relative aspect-[3/4] rounded-sm overflow-hidden bg-brand-card border border-brand-border mb-6"
                aria-label="DeltaX Solutions team"
              >
                <Image
                  src="/images/about-team.jpg"
                  alt="DeltaX Solutions team members collaborating in their Minnesota office"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-mono text-xs text-brand-accent tracking-widest mb-1">MINNESOTA, USA</p>
                  <p className="text-brand-light text-sm">Building the future of software, one project at a time.</p>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-py bg-brand-dark border-t border-brand-border" aria-label="Our mission">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimateIn direction="left">
              <div className="card">
                <span className="tag mb-4 block">Mission</span>
                <h3 className="text-display text-3xl text-brand-light mb-4">
                  WE ASPIRE TO BE<br />
                  <span className="text-brand-accent">WORLD-CLASS</span>
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  We aspire to be one of the top software development companies — designing and developing world-class websites and applications in less time while maintaining creative freedom.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn direction="right">
              <div className="card">
                <span className="tag mb-4 block">Vision</span>
                <h3 className="text-display text-3xl text-brand-light mb-4">
                  SOLUTIONS ACROSS<br />
                  <span className="text-brand-accent">ANY PLATFORM</span>
                </h3>
                <p className="text-brand-muted leading-relaxed">
                  DeltaX Solutions serves as a creative center, aiding in the creation of cohesive, expert solutions and delivering them with utmost simplicity, all for the purpose of enhancing the world around us.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-py border-t border-brand-border" aria-label="Company timeline">
        <div className="section-container">
          <AnimateIn className="mb-16">
            <span className="tag mb-4 block">History</span>
            <h2 className="text-display text-5xl text-brand-light">
              OUR <span className="text-brand-accent">JOURNEY</span>
            </h2>
          </AnimateIn>

          <div className="space-y-0">
            {milestones.map((item, i) => (
              <AnimateIn key={item.year} delay={i * 0.07}>
                <div className="flex items-start gap-8 py-6 border-b border-brand-border group">
                  <span className="text-display text-3xl text-brand-accent tracking-wider w-20 flex-shrink-0 group-hover:text-brand-light transition-colors">
                    {item.year}
                  </span>
                  <p className="text-brand-muted leading-relaxed pt-1 group-hover:text-brand-light transition-colors">
                    {item.event}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-brand-dark border-t border-brand-border text-center" aria-label="Join us">
        <div className="section-container">
          <AnimateIn>
            <h2 className="text-display text-5xl md:text-6xl text-brand-light mb-6">
              JOIN US ON THE<br /><span className="text-brand-accent">JOURNEY</span>
            </h2>
            <p className="text-brand-muted mb-10 max-w-xl mx-auto">
              Continue crafting the future of web development — one exceptional project at a time.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/say-hi" className="btn-primary text-base px-10 py-4">Start a Project</Link>
              <Link href="/career" className="btn-outline text-base px-10 py-4">Join Our Team</Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
