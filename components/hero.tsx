import { ArrowRight, Download } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden" id="home">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-noise pointer-events-none"></div>
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-primary/20 text-xs font-label text-primary">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Open to Remote &amp; Full-Time · Available Across All Time Zones</span>
            </div>
            <div>
              <span className="font-label text-primary uppercase tracking-[0.2em] text-sm font-bold block">Software Engineer | Full-Stack &amp; Mobile Developer</span>
            </div>
            <h1 className="font-headline text-6xl md:text-7xl font-bold text-white leading-tight">
              Abel Legesse
            </h1>
          </div>
          <p className="font-body text-on-surface-variant text-lg leading-relaxed font-medium">
            Results-oriented Software Engineer specializing in architecting complex, scalable systems with Microservices, Clean Architecture, and Kafka — and shipping production-grade web &amp; mobile applications with Flutter, React, Next.js, Angular, Nest.js, and Laravel.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center w-full space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              className="signature-glow text-on-primary-fixed px-8 py-4 rounded-xl font-bold flex items-center justify-center w-full sm:w-auto space-x-2 hover:shadow-[0px_0px_30px_rgba(0,240,255,0.3)] transition-all"
              href="#projects"
            >
              <span>View Projects</span>
              <ArrowRight size={20} />
            </a>
            <a
              className="px-8 py-4 rounded-xl border border-outline-variant/40 font-bold text-foreground hover:bg-white/5 transition-all flex items-center justify-center w-full sm:w-auto space-x-2"
              href="/Abel%20Legesse%20cv.pdf"
            >
              <span>Download CV</span>
              <Download size={20} />
            </a>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end mt-8 md:mt-0">
          <div className="absolute -inset-4 bg-primary/20 rounded-[2rem] blur-2xl"></div>
          <div className="relative w-full max-w-sm sm:max-w-md md:w-[420px] md:h-[640px] h-[420px] rounded-[2rem] overflow-hidden bg-surface-container-low border border-outline-variant/10 flex items-center justify-center">
            <img
              alt="Abel Legesse portrait"
              className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-700"
              src="/hero_portfolio.jpg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
