// src/app/career/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
  title: 'Career — Join DeltaX Solutions | Software Development Jobs Minnesota',
  description:
    "Join the DeltaX Solutions team. We're looking for passionate developers, designers, and problem-solvers to help us build the future of software.",
  alternates: { canonical: 'https://deltax.solutions/career' },
}

const openRoles = [
  {
    title: 'Full-Stack Developer',
    type: 'Full-time',
    location: 'Minnesota / Remote',
    stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'UI/UX Designer',
    type: 'Full-time',
    location: 'Minnesota / Remote',
    stack: ['Figma', 'Design Systems', 'User Research'],
  },
  {
    title: 'Mobile Developer',
    type: 'Full-time',
    location: 'Remote',
    stack: ['Flutter', 'React Native', 'iOS', 'Android'],
  },
]

export default function CareerPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 border-b border-brand-border grid-bg" aria-label="Career header">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(200,169,110,0.05) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="section-container">
          <AnimateIn>
            <nav className="flex items-center gap-2 font-mono text-xs text-brand-muted mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-brand-accent transition-colors">Home</Link>
              <span>/</span>
              <span className="text-brand-accent">Career</span>
            </nav>
            <h1 className="text-display text-6xl md:text-8xl text-brand-light mb-6">
              JOIN<br /><span className="text-brand-accent">THE TEAM</span>
            </h1>
            <p className="text-brand-muted text-lg max-w-2xl leading-relaxed">
              We're building something extraordinary. Come be a part of it.
            </p>
          </AnimateIn>
        </div>
      </section>

      <section className="section-py" aria-label="Open positions">
        <div className="section-container">
          <AnimateIn className="mb-12">
            <span className="tag mb-4 block">Open Positions</span>
            <h2 className="text-display text-5xl text-brand-light">
              WE'RE <span className="text-brand-accent">HIRING</span>
            </h2>
          </AnimateIn>

          <div className="space-y-4">
            {openRoles.map((role, i) => (
              <AnimateIn key={role.title} delay={i * 0.1}>
                <div className="card group flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <h3 className="text-display text-2xl text-brand-light tracking-wider mb-2">
                      {role.title.toUpperCase()}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-xs font-mono text-brand-muted">
                      <span>{role.type}</span>
                      <span>·</span>
                      <span>{role.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {role.stack.map((s) => (
                        <span key={s} className="px-2.5 py-1 border border-brand-border text-xs font-mono text-brand-muted rounded-sm">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/say-hi?role=${encodeURIComponent(role.title)}`}
                    className="btn-outline flex-shrink-0 text-xs"
                    aria-label={`Apply for ${role.title}`}
                  >
                    Apply Now
                  </Link>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={0.4} className="mt-12 card text-center py-12">
            <h3 className="text-display text-3xl text-brand-light mb-4">
              DON'T SEE YOUR <span className="text-brand-accent">ROLE?</span>
            </h3>
            <p className="text-brand-muted mb-8 max-w-md mx-auto text-sm">
              We're always looking for talented people. Send us your portfolio and tell us how you'd fit in.
            </p>
            <Link href="/say-hi" className="btn-primary">Get in Touch</Link>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
