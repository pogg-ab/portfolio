import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-headline' })

export const metadata: Metadata = {
  title: 'Abel Legesse | Software Engineer · Full-Stack & Mobile Developer',
  description: 'Software Engineer specializing in Microservices, Clean Architecture, Kafka, Nest.js, Laravel, Flutter, React, Next.js, Angular, and cloud/VPS deployments.',
  openGraph: {
    title: 'Abel Legesse | Software Engineer · Full-Stack & Mobile Developer',
    description: 'Architecting scalable microservices, event-driven backends, and production-grade web & mobile applications.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abel Legesse | Software Engineer · Full-Stack & Mobile Developer',
    description: 'Architecting scalable microservices, event-driven backends, and production-grade web & mobile applications.',
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon-light-32x32.png',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${manrope.variable} font-body bg-background text-foreground antialiased selection:bg-primary-container selection:text-on-primary-fixed`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
