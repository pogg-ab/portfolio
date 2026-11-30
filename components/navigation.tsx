'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-[#000f21]/80 backdrop-blur-xl font-headline tracking-tight border-b border-white/5">
      <nav className="flex justify-between items-center px-6 md:px-12 py-5 max-w-7xl mx-auto">
        <a href="#home" className="text-xl font-bold tracking-tighter text-white">Abel Legesse</a>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="text-on-surface-variant hover:text-primary transition-colors duration-300 text-sm font-medium"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <Link href="/resume" className="bg-primary-container text-on-primary-fixed px-5 py-2 rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all glow-cyan cursor-pointer">
            Resume
          </Link>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-on-surface-variant hover:text-white hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-[#000f21]/95 border-t border-white/5 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-on-surface-variant hover:text-primary transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
