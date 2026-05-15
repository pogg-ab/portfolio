import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-headline' })

export const metadata: Metadata = {
  title: 'Abel Legesse | Software Engineer Portfolio',
  description: 'Building Digital Architectures that Matter. Software Engineer specializing in high-performance Full-Stack and Mobile applications.',
  generator: 'v0.app',
  icons: {
    icon: '/hero_portfolio.jpg',
    shortcut: '/hero_portfolio.jpg',
    apple: '/hero_portfolio.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${manrope.variable} font-body bg-background text-foreground antialiased selection:bg-primary-container selection:text-on-primary-fixed`}>
        {children}
      </body>
    </html>
  )
}
