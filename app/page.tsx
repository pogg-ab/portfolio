import Hero from '@/components/hero'
import Navigation from '@/components/navigation'
import About from '@/components/about'
import Projects from '@/components/projects'
import Experience from '@/components/experience'
import Skills from '@/components/skills'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}
