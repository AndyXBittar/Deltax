import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Say Hi — Start Your Project | DeltaX Solutions',
  description:
    'Ready to build something great? Contact DeltaX Solutions to discuss your web app, mobile app, or enterprise software project. Based in Minnesota, serving clients worldwide.',
  alternates: { canonical: 'https://deltax.solutions/say-hi' },
  openGraph: {
    title: 'Say Hi | DeltaX Solutions',
    description: 'Start your next project with DeltaX Solutions.',
    url: 'https://deltax.solutions/say-hi',
  },
}

export { default } from './page'
