import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | DeltaX Solutions',
  description: 'DeltaX Solutions privacy policy — how we collect, use, and protect your personal information.',
  alternates: { canonical: 'https://deltax.solutions/privacy-policy' },
  robots: { index: false, follow: true },
}

export default function PrivacyPage() {
  return (
    <section className="pt-40 pb-24" aria-label="Privacy policy">
      <div className="section-container max-w-3xl">
        <nav className="flex items-center gap-2 font-mono text-xs text-brand-muted mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-accent transition-colors">Home</Link>
          <span>/</span>
          <span className="text-brand-accent">Privacy Policy</span>
        </nav>

        <h1 className="text-display text-5xl text-brand-light mb-4 tracking-wider">PRIVACY POLICY</h1>
        <p className="font-mono text-xs text-brand-muted mb-16">Last updated: January 2024</p>

        <div className="prose prose-invert max-w-none space-y-10 text-brand-muted leading-relaxed">
          {[
            {
              title: 'Information We Collect',
              body: 'We collect information you provide directly to us when you fill out our contact form, including your name, email address, company name, and project details. We may also collect usage data such as pages visited and time spent on our site through analytics tools.',
            },
            {
              title: 'How We Use Your Information',
              body: 'We use the information we collect to respond to your inquiries, provide our services, send project-related communications, and improve our website. We do not sell your personal information to third parties.',
            },
            {
              title: 'Data Retention',
              body: 'We retain your contact information for as long as necessary to fulfill the purposes for which it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements.',
            },
            {
              title: 'Cookies',
              body: 'We may use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.',
            },
            {
              title: 'Contact Us',
              body: 'If you have any questions about this Privacy Policy, please contact us at hello@deltax.solutions.',
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-display text-2xl text-brand-light tracking-wider mb-4">
                {section.title.toUpperCase()}
              </h2>
              <p>{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
