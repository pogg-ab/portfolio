'use client'

import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        return
      }

      if (data.sent) {
        setStatus('sent')
        setFormData({ name: '', email: '', message: '' })
        return
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)
      const body = encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)
      window.location.href = `mailto:abellegesse29@gmail.com?subject=${subject}&body=${body}`
      setStatus('mailto')
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="py-32 bg-surface-container-low" id="contact">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="font-label text-primary uppercase tracking-[0.2em] text-sm font-bold">Contact</span>
              <h2 className="font-headline text-5xl font-bold text-white">Get In Touch</h2>
              <p className="text-on-surface-variant text-lg">Have a vision? Let’s architect it into reality together.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container text-primary group-hover:signature-glow group-hover:text-on-primary-fixed transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Phone</p>
                  <a href="tel:+251941291766" className="text-white font-bold hover:text-primary transition-colors">+251 941 291 766</a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container text-primary group-hover:signature-glow group-hover:text-on-primary-fixed transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Email</p>
                  <a href="mailto:abellegesse29@gmail.com" className="text-white font-bold hover:text-primary transition-colors">abellegesse29@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container text-primary group-hover:signature-glow group-hover:text-on-primary-fixed transition-all">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Location &amp; Availability</p>
                  <p className="text-white font-bold">Addis Ababa, Ethiopia · Available Across All Time Zones (Remote &amp; Local)</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <a href="https://linkedin.com/in/abel-legesse-pog" target="_blank" className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:text-primary transition-colors border border-outline-variant/10">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/pogg-ab" target="_blank" className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:text-primary transition-colors border border-outline-variant/10">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div className="bg-surface-container p-10 rounded-2xl glow-cyan">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-label text-on-surface-variant uppercase tracking-widest font-bold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label text-on-surface-variant uppercase tracking-widest font-bold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="john@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label text-on-surface-variant uppercase tracking-widest font-bold">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full signature-glow text-on-primary-fixed font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                <Send size={18} />
              </button>
              {status === 'sent' && (
                <p className="text-sm text-emerald-400 text-center">Message sent successfully! I&apos;ll get back to you soon.</p>
              )}
              {status === 'mailto' && (
                <p className="text-sm text-primary text-center">Opening your email client to send directly to abellegesse29@gmail.com.</p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-400 text-center">Something went wrong. Please email me directly at abellegesse29@gmail.com.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
