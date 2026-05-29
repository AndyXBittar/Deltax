import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center grid-bg" aria-label="Page not found">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(200,169,110,0.04) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="section-container text-center relative">
        <p className="font-mono text-xs text-brand-accent tracking-widest mb-6">404 — PAGE NOT FOUND</p>
        <h1 className="text-display text-[10rem] md:text-[16rem] text-brand-border leading-none mb-8 select-none" aria-hidden="true">
          404
        </h1>
        <p className="text-brand-muted max-w-sm mx-auto mb-10 text-lg">
          This page has gone off the grid. Let's get you back on track.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/say-hi" className="btn-outline">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
