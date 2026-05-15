import Link from 'next/link'

export default function Navigation() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#000f21]/60 backdrop-blur-xl font-headline tracking-tight">
      <nav className="flex justify-between items-center px-12 py-6 max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tighter text-white">Abel Legesse</div>
        <div className="hidden md:flex items-center space-x-8">
          <a className="text-primary font-semibold border-b-2 border-primary pb-1" href="#home">Home</a>
          <a className="text-on-surface-variant hover:text-white transition-colors duration-300" href="#about">About</a>
          <a className="text-on-surface-variant hover:text-white transition-colors duration-300" href="#projects">Projects</a>
          <a className="text-on-surface-variant hover:text-white transition-colors duration-300" href="#experience">Experience</a>
          <a className="text-on-surface-variant hover:text-white transition-colors duration-300" href="#contact">Contact</a>
        </div>
        <Link href="/resume" className="bg-primary-container text-on-primary-fixed px-6 py-2 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all glow-cyan cursor-pointer">
          Resume
        </Link>
      </nav>
    </header>
  )
}
