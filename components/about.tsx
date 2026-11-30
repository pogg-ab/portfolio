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
            I’m Abel Legesse — a results-oriented Software Engineer specializing in architecting complex, scalable systems. I have proven expertise in Microservices, Clean Architecture, and event-driven patterns with Kafka.
          </p>

          <p className="mt-4 text-on-surface-variant text-lg leading-relaxed font-medium">
            My experience spans end-to-end delivery of multiple production-grade mobile and web applications using Flutter, React, Next.js, Angular, Nest.js, and Laravel, backed by PostgreSQL, MongoDB, MySQL, and Redis.
          </p>

          <p className="mt-4 text-on-surface-variant text-lg leading-relaxed font-medium">
            On the infrastructure side, I bring senior-level proficiency in VPS and cPanel deployment, server management, NGINX, Docker, CI/CD, and cloud infrastructure across AWS (including Amazon S3) and Azure.
          </p>

          <p className="mt-4 text-on-surface-variant text-lg leading-relaxed font-medium">
            Want to see specific projects or review my CV? Download my resume or get in touch — I’m always open to collaborating on ambitious, user-focused systems.
          </p>

          
        </div>
      </div>
    </section>
  )
}
