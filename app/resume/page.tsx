import React from 'react'

export default function ResumePage() {
  return (
    <main className="max-w-4xl mx-auto py-12 sm:py-20 px-6">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">ABEL LEGESSE</h1>
        <p className="text-lg text-slate-600">Senior Full-Stack & Mobile App Developer</p>
        <p className="mt-2 text-sm text-slate-500">Addis Ababa, Ethiopia • abellegesse29@gmail.com • github.com/pogg-ab • linkedin.com/in/abel-legesse</p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Summary</h2>
        <p className="mt-2 text-slate-700">
          Senior Full-Stack and Mobile App Developer with a proven track record of delivering production-grade web and mobile applications. Experienced in
          architecting scalable microservices, designing robust APIs, and leading cross-functional teams to deliver reliable, observable systems. Strong
          technical skills across frontend, backend, and mobile platforms including Next.js, React, Nest.js, Flutter, Laravel, Kafka, PostgreSQL, Redis,
          and containerized deployments.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Recent Projects</h2>
        <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-3">
          <li>
            <strong>Hobbe — Event Management System</strong> — Backend Engineer (Microservices). Tech: Nest.js, PostgreSQL, Kafka, Redis.
          </li>
          <li>
            <strong>Ready Meal — Order Processing System</strong> — Backend Engineer. Tech: Nest.js, Redis, Kafka.
          </li>
          <li>
            <strong>Basirah TV</strong> — Full-Stack Developer. Tech: Flutter, Laravel, React, MySQL.
          </li>
          <li>
            <strong>EthioHijra Recruitment Platform</strong> — Full-Stack Developer. Tech: Next.js, Laravel, MySQL.
          </li>
          <li>
            <strong>Alfaruk Streaming</strong> — Frontend Developer (Admin Panel). Tech: React, Redux.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Experience</h2>
        <div className="mt-3 space-y-4 text-slate-700">
          <div>
            <strong>Mobile Application Developer Intern</strong> — Skylink Technologies
            <div className="text-sm text-slate-500">June 2023 – August 2024 • Addis Ababa, Ethiopia</div>
            <ul className="list-disc pl-5 mt-2">
              <li>Led development of cross-platform apps in Flutter, achieving high code reuse.</li>
              <li>Engineered secure Laravel REST APIs with JWT for high-traffic environments.</li>
            </ul>
          </div>

          <div>
            <strong>Full Stack Engineer / Mobile Application Developer</strong> — Skylink Technologies
            <div className="text-sm text-slate-500">June 2024 – Present • Addis Ababa, Ethiopia</div>
            <ul className="list-disc pl-5 mt-2">
              <li>Developed responsive, type-safe user interfaces using Next.js, React and Vue.</li>
              <li>Architected microservices backends with Nest.js and Kafka for event-driven communication.</li>
              <li>Improved performance with Redis caching and database indexing strategies.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Education</h2>
        <p className="mt-2 text-slate-700">BSc Software Engineering — Adama Science and Technology University</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Technical Skills</h2>
        <div className="mt-3 text-slate-700 space-y-2">
          <div><strong>Languages:</strong> JavaScript/TypeScript, PHP, Dart, Python, SQL</div>
          <div><strong>Backend:</strong> Node.js, Nest.js, Laravel, REST APIs, GraphQL</div>
          <div><strong>Frontend / Mobile:</strong> React, Next.js, Flutter, Redux, Tailwind CSS</div>
          <div><strong>Databases & Messaging:</strong> PostgreSQL, MySQL, MongoDB, Redis, Kafka</div>
          <div><strong>DevOps:</strong> Docker, CI/CD, VPS deployment, Azure</div>
        </div>
      </section>

      <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
        <a
          href="/Abel%20Legesse%20cv.pdf"
          download
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block signature-glow text-on-primary-fixed font-bold px-6 py-3 rounded-md text-center w-full sm:w-auto"
        >
          Download CV
        </a>
        <a
          href="/Abel%20Legesse%20cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-on-surface-variant text-center w-full sm:w-auto"
        >
          Open PDF in new tab
        </a>
      </div>
    </main>
  )
}
