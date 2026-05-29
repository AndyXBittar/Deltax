import type { Metadata } from 'next'
import Link from 'next/link'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
  title: "Our Way — How We Build Software | DeltaX Solutions",
  description:
    "Discover DeltaX Solutions' development process — from discovery and design to development, testing, and launch. Our proven methodology delivers results.",
  alternates: { canonical: 'https://deltax.solutions/our-way' },
}

const steps = [
  {
    number: '01',
    phase: 'Discovery',
    title: 'Understand Your Vision',
    description:
      "We start by deeply understanding your business, your users, and the problem you're solving. Through stakeholder interviews, competitor analysis, and market research, we map out exactly what success looks like for you.",
    deliverables: ['Project Brief', 'Requirements Document', 'Timeline & Budget'],
  },
  {
    number: '02',
    phase: 'Design',
    title: 'Craft the Experience',
    description:
      'Our designers translate insights into wireframes, then high-fidelity prototypes. We iterate with you until the design is exactly right — before a single line of code is written. User testing validates every decision.',
    deliverables: ['Wireframes', 'Interactive Prototype', 'Design System'],
  },
  {
    number: '03',
    phase: 'Development',
    title: 'Build with Precision',
    description:
      'Our engineers write clean, maintainable, and scalable code using modern frameworks. Agile sprints keep you in the loop — you see real progress every two weeks. No surprises, no black boxes.',
    deliverables: ['Production Code', 'Code Reviews', 'Sprint Demos'],
  },
  {
    number: '04',
    phase: 'Testing',
    title: 'Ensure Quality',
    description:
      'Rigorous QA testing — automated and manual — covers every edge case. Performance audits, security checks, and accessibility reviews ensure your product is bulletproof before it ever reaches users.',
    deliverables: ['QA Report', 'Performance Audit', 'Security Review'],
  },
  {
    number: '05',
    phase: 'Launch',
    title: 'Go Live with Confidence',
    description:
      "We handle deployment, monitoring, and post-launch support. Your launch is not the end — it's the beginning. We track metrics, gather user feedback, and help you iterate to keep growing.",
    deliverables: ['Deployment', 'Monitoring Setup', 'Post-Launch Support'],
  },
]

const values = [
  {
    title: 'Transparency',
    description: "No black boxes. You see exactly what we're building and why, at every step.",
  },
  {
    title: 'Craftsmanship',
    description: 'We take pride in clean code, thoughtful design, and attention to every detail.',
  },
  {
    title: 'Partnership',
    description: "We're not vendors — we're your technical co-founders. Your success is our success.",
  },
  {
    title: 'Speed',
    description: 'We move fast without breaking things. Agile sprints deliver real results, fast.',
  },
]

export default function OurWayPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-20 border-b border-brand-border grid-bg" aria-label="Our Way header">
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
              <span className="text-brand-accent">Our Way</span>
            </nav>
            <h1 className="text-display text-6xl md:text-8xl text-brand-light mb-6">
              OUR<br /><span className="text-brand-accent">WAY</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
              We hold the belief that creating something truly remarkable requires both enjoyment and a sincere passion for the process.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Process steps */}
      <section className="section-py" aria-label="Development process">
        <div className="section-container">
          <AnimateIn className="mb-16">
            <span className="tag mb-4 block">Process</span>
            <h2 className="text-display text-5xl text-brand-light">
              HOW WE <span className="text-brand-accent">WORK</span>
            </h2>
          </AnimateIn>

          <div className="relative">
            {/* Vertical timeline line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-accent via-brand-border to-transparent hidden md:block"
              aria-hidden="true"
            />

            <div className="space-y-12">
              {steps.map((step, i) => (
                <AnimateIn key={step.number} delay={i * 0.1} direction="left">
                  <article
                    className="md:pl-16 relative"
                    aria-labelledby={`step-title-${i}`}
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute left-3.5 top-1 w-5 h-5 rounded-full border-2 border-brand-accent bg-brand-black hidden md:flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                    </div>

                    <div className="card hover:border-brand-accent/40">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <span className="font-mono text-xs text-brand-accent tracking-widest">{step.phase}</span>
                          <h3 id={`step-title-${i}`} className="text-display text-3xl text-brand-light mt-1 tracking-wider">
                            {step.number}. {step.title.toUpperCase()}
                          </h3>
                        </div>
                      </div>
                      <p className="text-brand-muted leading-relaxed mb-6">{step.description}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="font-mono text-xs text-brand-muted tracking-widest mr-2">Deliverables:</span>
                        {step.deliverables.map((d) => (
                          <span key={d} className="px-3 py-1 border border-brand-border font-mono text-xs text-brand-muted rounded-sm">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-py bg-brand-dark border-t border-brand-border" aria-label="Our values">
        <div className="section-container">
          <AnimateIn className="mb-16 text-center">
            <span className="tag mb-4 block">Values</span>
            <h2 className="text-display text-5xl md:text-6xl text-brand-light">
              WHAT DRIVES <span className="text-brand-accent">US</span>
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((value, i) => (
              <AnimateIn key={value.title} delay={i * 0.1}>
                <div className="card text-center">
                  <h3 className="text-display text-2xl text-brand-accent mb-4 tracking-wider">
                    {value.title.toUpperCase()}
                  </h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{value.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py border-t border-brand-border text-center" aria-label="Start a project">
        <div className="section-container">
          <AnimateIn>
            <h2 className="text-display text-5xl md:text-6xl text-brand-light mb-6">
              READY TO START<br /><span className="text-brand-accent">YOUR PROJECT?</span>
            </h2>
            <p className="text-brand-muted mb-10 max-w-xl mx-auto">
              Let's talk about your vision and turn it into reality together.
            </p>
            <Link href="/say-hi" className="btn-primary text-base px-10 py-4">
              Say Hi
            </Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
