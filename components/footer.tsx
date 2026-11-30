export default function Footer() {
  return (
    <footer className="bg-[#000f21] w-full py-12 border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 max-w-7xl mx-auto">
        <div className="font-body text-sm tracking-wide text-slate-500 mb-4 md:mb-0">
          © 2026 Abel Legesse. Built with Architectural Depth.
        </div>
        <div className="flex items-center space-x-8">
          <a className="text-slate-400 hover:text-primary transition-all duration-300 hover:-translate-y-1 font-body text-sm tracking-wide" href="https://linkedin.com/in/abel-legesse-pog" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="text-slate-400 hover:text-primary transition-all duration-300 hover:-translate-y-1 font-body text-sm tracking-wide" href="https://github.com/pogg-ab" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="text-slate-400 hover:text-primary transition-all duration-300 hover:-translate-y-1 font-body text-sm tracking-wide" href="mailto:abellegesse29@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  )
}
