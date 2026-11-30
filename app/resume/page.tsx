import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function ResumePage() {
  return (
    <main className="max-w-4xl mx-auto py-12 sm:py-20 px-6 text-foreground">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      <header className="mb-10 pb-8 border-b border-white/10">
        <h1 className="text-4xl font-headline font-bold text-white">ABEL LEGESSE</h1>
        <p className="text-lg text-primary mt-1 font-medium">Software Engineer | Full-Stack &amp; Mobile Developer</p>
        <p className="mt-3 text-sm text-on-surface-variant">
          Addis Ababa, Ethiopia (Available Across All Time Zones) •{' '}
          <a href="tel:+251941291766" className="hover:text-primary transition-colors">+251 941 291 766</a> •{' '}
          <a href="mailto:abellegesse29@gmail.com" className="hover:text-primary transition-colors">abellegesse29@gmail.com</a> •{' '}
          <a href="https://github.com/pogg-ab" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">github.com/pogg-ab</a> •{' '}
          <a href="https://linkedin.com/in/abel-legesse-pog" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">linkedin.com/in/abel-legesse-pog</a>
        </p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-headline font-semibold text-white">Summary</h2>
        <p className="mt-2 text-on-surface-variant leading-relaxed">
          Results-oriented Software Engineer specializing in architecting complex, scalable systems. Proven expertise in Microservices, Clean Architecture, and event-driven patterns with Kafka. End-to-end experience launching multiple production-grade mobile and web applications (Flutter, React, Angular, Nest.js, Laravel). Senior-level proficiency in VPS and cPanel deployment, server management, and cloud infrastructure (AWS, Azure).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-headline font-semibold text-white">Core System Architectures</h2>
        <ul className="mt-3 list-disc pl-5 text-on-surface-variant space-y-3">
          <li>
            <strong className="text-white">Hobbe — Event Management System</strong> — Backend Engineer (Microservices Project). Clean Architecture, microservices, Kafka event-driven chatting, payments, location-based discovery, QR ticketing, and live-streaming.
          </li>
          <li>
            <strong className="text-white">KANAB Motors Sales, Inventory &amp; Customer Account Management System</strong> — Full-Stack Developer. Enterprise vehicle assembly platform with Customer Ledger, allotment rules preventing double allocation, and multi-currency landed cost calculation.
          </li>
          <li>
            <strong className="text-white">IHSAN-RMS (Real Estate Management System)</strong> — Full-Stack Developer. CRM lead pipelines, property unit status workflows, installment scheduling, automated payment tracking, and JWT-secured RBAC.
          </li>
          <li>
            <strong className="text-white">Building Management System</strong> — Full-Stack Developer. Wide-scale building management platform handling facility maintenance and financial reporting.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-headline font-semibold text-white">Production Applications &amp; Deployments</h2>
        <ul className="mt-3 list-disc pl-5 text-on-surface-variant space-y-3">
          <li>
            <strong className="text-white">Basirah TV App (Play Store)</strong> — Full-Stack Developer. Subscription-based streaming platform built with Flutter app, Laravel API, and React admin panel.
          </li>
          <li>
            <strong className="text-white">Minber Super App TV (Play Store)</strong> — Backend &amp; Admin Panel Engineer. Co-developed backend infrastructure and CMS suite for a high-traffic media application.
          </li>
          <li>
            <strong className="text-white">EthioHijra Recruitment Platform (Live Website)</strong> — Full-Stack Developer. Cross-border recruitment platform connecting Ethiopian talent with international employers.
          </li>
          <li>
            <strong className="text-white">Elite Employment Platform (Live Website)</strong> — Full-Stack Developer. Transparent, compliant recruitment web platform connecting Ethiopian talent with verified international employers.
          </li>
          <li>
            <strong className="text-white">Alfaruk App (Play Store)</strong> — Frontend Admin Developer. Complex CMS for movie/series streaming with Bunny.net storage integration.
          </li>
          <li>
            <strong className="text-white">ID-Printing System</strong> — Full-Stack Developer. Automated system for designing and batch printing identification cards.
          </li>
          <li>
            <strong className="text-white">Ready Meal — Order Processing System (Play Store)</strong> — Backend Engineer. Microservices backend with Nest.js, Redis, and Kafka.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-headline font-semibold text-white">Experience</h2>
        <div className="mt-3 space-y-4 text-on-surface-variant">
          <div>
            <strong className="text-white">Software Engineer</strong> — Skylink Technologies
            <div className="text-sm text-primary/80">2024 – Present • Addis Ababa, Ethiopia</div>
          </div>

          <div>
            <strong className="text-white">Software Engineer Intern</strong> — Ministry of Innovation
            <div className="text-sm text-primary/80">2023 • Addis Ababa, Ethiopia</div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-headline font-semibold text-white">Education</h2>
        <p className="mt-2 text-on-surface-variant">
          <strong className="text-white">BSc Software Engineering</strong> — Adama Science and Technology University (Exp. 2025 • Adama, Ethiopia)
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-headline font-semibold text-white">Technical Skills</h2>
        <div className="mt-3 text-on-surface-variant space-y-2">
          <div><strong className="text-white">Architecture:</strong> Microservices, Clean Architecture, Event-Driven (Kafka, Redis)</div>
          <div><strong className="text-white">Backend:</strong> Node.js, Nest.js, Laravel, Express, REST APIs, GraphQL</div>
          <div><strong className="text-white">Frontend:</strong> React, Next.js, Angular, Redux, Tailwind CSS</div>
          <div><strong className="text-white">Mobile:</strong> Flutter (Provider, Riverpod), React Native</div>
          <div><strong className="text-white">Cloud / DevOps:</strong> AWS, Amazon S3, Docker, Azure, CI/CD, NGINX, Hostinger, Senior VPS &amp; cPanel Deployment</div>
          <div><strong className="text-white">Databases:</strong> PostgreSQL, MongoDB, MySQL, Redis</div>
          <div><strong className="text-white">Languages:</strong> JavaScript, TypeScript, Python, PHP, Dart, Java, SQL</div>
          <div><strong className="text-white">Security &amp; Quality:</strong> JWT, RBAC, OAuth2, Automated Testing, OpenAPI / Swagger, Git &amp; GitHub</div>
        </div>
      </section>

      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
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
          className="text-on-surface-variant hover:text-white transition-colors text-center w-full sm:w-auto px-4 py-3"
        >
          Open PDF in new tab
        </a>
      </div>
    </main>
  )
}
