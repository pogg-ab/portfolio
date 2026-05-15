'use client'

import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', message: '' })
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
                  <p className="text-white font-bold">+251 941 291 766</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container text-primary group-hover:signature-glow group-hover:text-on-primary-fixed transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Email</p>
                  <p className="text-white font-bold">abellegesse29@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container text-primary group-hover:signature-glow group-hover:text-on-primary-fixed transition-all">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Location</p>
                  <p className="text-white font-bold">Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <a href="https://linkedin.com/in/abel-legesse-b9886428b" target="_blank" className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:text-primary transition-colors border border-outline-variant/10">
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
                className="w-full signature-glow text-on-primary-fixed font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
