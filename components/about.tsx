export default function About() {
  return (
    <section className="py-32 bg-surface-container-low" id="about">
      <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 gap-24 items-center">
        <div className="space-y-4">
          <span className="font-label text-primary uppercase tracking-[0.2em] text-sm font-bold">The Architect</span>
          <h2 className="font-headline text-5xl font-bold text-white">About Me</h2>
          <div className="w-20 h-1 bg-primary"></div>
        </div>

        <div>
          <p className="text-on-surface-variant text-lg leading-relaxed font-medium">
            I’m Abel Legesse — a results-driven Software Engineer who designs and delivers reliable, scalable systems and delightful cross-platform applications. I blend backend architecture, event-driven patterns, and a product-minded approach to build solutions that are maintainable, observable, and ready for production.
          </p>

          <p className="mt-4 text-on-surface-variant text-lg leading-relaxed font-medium">
            My expertise spans microservices and event-driven architectures (Kafka), API design with Nest.js and Laravel, and mobile/web development with Flutter and React/Next.js. I focus on performance and resilience using Redis caching, PostgreSQL, and pragmatic CI/CD workflows for consistent deployments across VPS and cloud providers.
          </p>

          <p className="mt-4 text-on-surface-variant text-lg leading-relaxed font-medium">
            In recent projects I’ve architected large-scale backends, implemented Kafka-based event communication, and improved API response times and reliability through caching and indexing strategies. I prioritize clear APIs, automated delivery, and measurable impact — reducing latency and improving developer productivity.
          </p>

          <p className="mt-4 text-on-surface-variant text-lg leading-relaxed font-medium">
            Want to see specific projects or review my CV? Download my resume or get in touch — I’m always open to collaborating on ambitious, user-focused systems.
          </p>

          
        </div>
      </div>
    </section>
  )
}
