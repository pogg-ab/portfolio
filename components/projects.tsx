'use client'

import { useState, useEffect } from 'react'
import { ExternalLink, Layers, Smartphone, X } from 'lucide-react'

interface ProjectItem {
  title: string
  category: 'Core System Architecture' | 'Production Application'
  role: string
  description: string
  tech: string[]
  link?: string
  linkLabel?: string
  image?: string
  details: string
}

const coreProjects: ProjectItem[] = [
  {
    title: 'Hobbe',
    category: 'Core System Architecture',
    role: 'Backend Engineer (Microservices Project)',
    description: 'A large-scale event management system built with Microservices and Clean Architecture. Features real-time chatting, secure payments, and QR-based ticketing.',
    tech: ['NEST.JS', 'KAFKA', 'POSTGRESQL', 'REDIS'],
    link: 'https://hobbeplatform.com/',
    linkLabel: 'Visit Website',
    image: '/hobbe.jpg',
    details: `Hobbe - Event Management System\nBackend Engineer (Microservices Project)\nNest.js, PostgreSQL, Kafka, Redis\n\u2022 Architecting a large-scale back-end using Clean Architecture and microservices for high horizontal scalability.\n\u2022 Implementing event-driven logic with Kafka for real-time chatting, payment integration, and QR-based ticketing.\n\u2022 Integrating location-based discovery and high-throughput live-streaming functionality.`
  },
  {
    title: 'KANAB Motors',
    category: 'Core System Architecture',
    role: 'Full-Stack Developer',
    description: 'Enterprise sales, inventory, and customer account management platform for vehicle assembly with customer ledger, allotment rules, and multi-currency landed cost calculation.',
    tech: ['FULL-STACK', 'CUSTOMER LEDGER', 'INVENTORY', 'MULTI-CURRENCY'],
    details: `KANAB Motors Sales, Inventory & Customer Account Management System\nFull-Stack Developer\n\u2022 Architected an enterprise sales, inventory, and customer account management platform for vehicle assembly.\n\u2022 Engineered a Customer Ledger tracking deposits, installment schedules, customer credits, and refund workflows.\n\u2022 Implemented vehicle allotment rules preventing double allocation and multi-currency landed cost calculation.`
  },
  {
    title: 'IHSAN-RMS',
    category: 'Core System Architecture',
    role: 'Full-Stack Developer',
    description: 'Enterprise real estate management system digitizing CRM lead pipelines, property unit status workflows, installment scheduling, and automated payment tracking.',
    tech: ['CRM PIPELINES', 'JWT', 'RBAC', 'PAYMENTS'],
    details: `IHSAN-RMS (Real Estate Management System)\nFull-Stack Developer\n\u2022 Architected an enterprise real estate platform digitizing CRM lead pipelines and property unit status workflows.\n\u2022 Engineered modules for installment scheduling, automated payment collection tracking, and JWT-secured RBAC.`
  },
  {
    title: 'Building Management System',
    category: 'Core System Architecture',
    role: 'Full-Stack Developer',
    description: 'Wide-scale building management platform handling facility maintenance workflows and comprehensive financial reporting.',
    tech: ['FACILITY OPS', 'FINANCIAL REPORTING', 'FULL-STACK'],
    details: `Building Management System\nFull-Stack Developer\n\u2022 Architected a wide-scale building management platform handling facility maintenance and financial reporting.`
  },
  {
    title: 'Ready Meal',
    category: 'Production Application',
    role: 'Backend Engineer',
    description: 'High-performance order processing system handling user authentication and restaurant data management with Kafka-based event-driven logic.',
    tech: ['NEST.JS', 'KAFKA', 'REDIS'],
    link: 'https://play.google.com/store/apps/details?id=com.skylink.meal_ordering_app',
    linkLabel: 'Play Store',
    image: '/ready%20meal.jpg',
    details: `Ready Meal - Order Processing System (Play Store)\nBackend Engineer\nNest.js, Redis, Kafka\n\u2022 Architected a microservices-based backend handling order processing, user authentication, and restaurant data management for a meal delivery platform.\n\u2022 Implemented Kafka-based event-driven logic to synchronize orders, payments, and notifications.\n\u2022 Optimized performance using Redis for caching menus and profiles, reducing DB latency and improving API response times.`
  },
  {
    title: 'Basirah TV',
    category: 'Production Application',
    role: 'Full-Stack Developer',
    description: 'Subscription-based streaming platform for video content. Features secure series viewing, bookmarks, and playlists with Flutter, Laravel API, and React admin panel.',
    tech: ['FLUTTER', 'LARAVEL', 'REACT', 'MYSQL'],
    link: 'https://play.google.com/store/search?q=basirah+tv&c=apps',
    linkLabel: 'Play Store',
    image: '/basirah.jpg',
    details: `Basirah TV App (Play Store)\nFull-Stack Developer\nFlutter, Laravel, React, MySQL\n\u2022 Developed a subscription-based streaming platform. Engineered the Flutter app, Laravel API, and React admin panel.`
  }
]

const productionProjects: ProjectItem[] = [
  {
    title: 'Minber Super App TV',
    category: 'Production Application',
    role: 'Backend & Admin Panel Engineer',
    description: 'High-traffic media application on Google Play Store (10K+ downloads) with co-developed backend infrastructure and a comprehensive CMS suite.',
    tech: ['BACKEND', 'CMS SUITE', '10K+ DOWNLOADS', 'PLAY STORE'],
    link: 'https://play.google.com/store/search?q=minber+tv+super+app&c=apps&hl=en',
    linkLabel: 'Play Store',
    details: `Minber Super App TV (Play Store — 10K+ Downloads)\nBackend & Admin Panel Engineer\n\u2022 Co-developed the back-end infrastructure and CMS suite for a high-traffic media application with 10K+ downloads on Google Play.`
  },
  {
    title: 'EthioHijra',
    category: 'Production Application',
    role: 'Full-Stack Developer',
    description: 'Cross-border recruitment platform connecting Ethiopian talent with international employers.',
    tech: ['NEXT.JS', 'LARAVEL', 'MYSQL'],
    image: '/ethio_hijra.png',
    link: 'https://ethiohijra.com/',
    linkLabel: 'Visit Website',
    details: `EthioHijra Recruitment Platform (Live Website)\nFull-Stack Developer\nNext.js, Laravel, MySQL\n\u2022 Built a cross-border recruitment platform connecting Ethiopian talent with international employers, managing the Next.js frontend and Laravel backend.`
  },
  {
    title: 'Elite Employment Platform',
    category: 'Production Application',
    role: 'Full-Stack Developer',
    description: 'Transparent, compliant recruitment web platform connecting Ethiopian talent with verified international employers.',
    tech: ['FULL-STACK', 'RECRUITMENT', 'LIVE WEBSITE'],
    details: `Elite Employment Platform (Live Website)\nFull-Stack Developer\n\u2022 Engineered a transparent, compliant recruitment web platform connecting Ethiopian talent with verified international employers.`
  },
  {
    title: 'Alfaruk Streaming',
    category: 'Production Application',
    role: 'Frontend Admin Developer',
    description: 'Complex CMS and administrative management dashboard for movie/series streaming with Bunny.net storage integration.',
    tech: ['REACT', 'REDUX', 'LARAVEL', 'BUNNY.NET'],
    image: '/alfaruk.png',
    link: 'https://play.google.com/store/search?q=alfaruk&c=apps',
    linkLabel: 'Play Store',
    details: `Alfaruk App (Play Store)\nFrontend Admin Developer\nReact, Redux, Laravel, Bunny.net\n\u2022 Developed a complex CMS for movie/series streaming with Bunny.net storage integration.`
  },
  {
    title: 'ID-Printing System',
    category: 'Production Application',
    role: 'Full-Stack Developer',
    description: 'Automated system for designing and batch printing identification cards.',
    tech: ['FULL-STACK', 'BATCH PRINTING', 'AUTOMATION'],
    details: `ID-Printing System\nFull-Stack Developer\n\u2022 Engineered an automated system for designing and batch printing identification cards.`
  }
]

function ProjectPlaceholder({ project }: { project: ProjectItem }) {
  const Icon = project.category === 'Core System Architecture' ? Layers : Smartphone
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#071426] via-[#0b1f38] to-[#08243c] p-6 text-center">
      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3">
        <Icon size={24} />
      </div>
      <span className="text-[11px] font-label uppercase tracking-[0.2em] text-primary/90">
        {project.category}
      </span>
      <span className="text-xs text-on-surface-variant mt-1">{project.role}</span>
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section className="py-32 bg-surface" id="projects">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div className="space-y-4">
            <span className="font-label text-primary uppercase tracking-[0.2em] text-sm font-bold">Portfolio</span>
            <h2 className="font-headline text-5xl font-bold text-white">Recent Projects</h2>
          </div>
          <p className="text-on-surface-variant max-w-md mt-6 md:mt-0">
            A complete selection of core system architectures and production applications spanning web, mobile, and administrative platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {coreProjects.map((project, idx) => (
            <div key={idx} onClick={() => setSelected(project)} className="group bg-surface-container-low rounded-xl overflow-hidden hover:-translate-y-2 transition-all duration-500 flex flex-col glow-cyan cursor-pointer">
              <div className="relative overflow-hidden flex items-center justify-center h-48 md:h-56">
                {project.image ? (
                  <img
                    alt={project.title}
                    className="max-h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                    src={project.image}
                  />
                ) : (
                  <ProjectPlaceholder project={project} />
                )}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="p-8 space-y-4 flex-grow flex flex-col">
                <div>
                  <span className="text-[11px] font-label uppercase tracking-widest text-primary/80">{project.role}</span>
                  <h3 className="text-2xl font-headline font-bold text-white mt-1">{project.title}</h3>
                </div>
                <p className="text-on-surface-variant text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 py-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="bg-surface-container-highest px-3 py-1 rounded-sm text-[10px] font-label text-primary border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <div className="pt-4 mt-auto">
                    <a onClick={(e) => e.stopPropagation()} className="inline-flex items-center text-primary font-bold space-x-2" href={project.link} target="_blank" rel="noopener noreferrer">
                      <span>{project.linkLabel ?? 'View'}</span>
                      <ExternalLink size={14} className="translate-x-0 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {productionProjects.map((project, idx) => (
            <div key={idx} onClick={() => setSelected(project)} className="group flex bg-surface-container-low rounded-xl overflow-hidden hover:bg-surface-container transition-all duration-500 border border-outline-variant/10 cursor-pointer">
              <div className="w-1/3 relative hidden sm:flex items-center justify-center p-4">
                {project.image ? (
                  <img
                    alt={project.title}
                    className="max-h-44 w-auto object-contain group-hover:scale-105 transition-transform duration-700"
                    src={project.image}
                  />
                ) : (
                  <div className="w-full h-full min-h-[140px] rounded-lg overflow-hidden">
                    <ProjectPlaceholder project={project} />
                  </div>
                )}
              </div>
              <div className="p-8 space-y-4 flex-grow">
                <div>
                  <span className="text-[11px] font-label uppercase tracking-widest text-primary/80">{project.role}</span>
                  <h3 className="text-2xl font-headline font-bold text-white mt-1">{project.title}</h3>
                </div>
                <p className="text-on-surface-variant text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="bg-surface-container-highest px-3 py-1 rounded-sm text-[10px] font-label text-primary uppercase">
                      {t}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <div className="pt-4">
                    <a onClick={(e) => e.stopPropagation()} className="inline-flex items-center text-primary font-bold space-x-2" href={project.link} target="_blank" rel="noopener noreferrer">
                      <span>{project.linkLabel ?? 'View'}</span>
                      <ExternalLink size={14} className="translate-x-0 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)}></div>
            <div className="relative z-50 w-full h-auto max-w-sm sm:max-w-md md:max-w-6xl mx-4 my-8 md:mx-6 md:my-0 rounded-lg md:rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/5">
              <div className="flex justify-end p-4 md:p-4">
                <button onClick={() => setSelected(null)} className="p-3 rounded-full bg-surface-container-highest hover:bg-white/5 shadow-md">
                  <X className="text-white" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-6 bg-gradient-to-br from-[#071426]/80 to-[#07182a] h-full md:h-auto">
                <div className="flex items-center justify-center bg-surface-container p-4 md:p-6 rounded-none md:rounded-lg border-t md:border-t-0 md:border border-white/5">
                  <div className="w-full h-full min-h-[220px] flex items-center justify-center">
                    {selected.image ? (
                      <img alt={selected.title} src={selected.image} className="max-h-[40vh] md:max-h-[68vh] w-auto object-contain rounded-md shadow-lg" />
                    ) : (
                      <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden">
                        <ProjectPlaceholder project={selected} />
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-4 md:p-8 flex flex-col overflow-auto max-h-[60vh] md:max-h-[none]">
                  <span className="text-xs font-label uppercase tracking-widest text-primary mb-2">{selected.category}</span>
                  <h2 className="text-3xl md:text-4xl font-headline font-extrabold text-white">{selected.title}</h2>
                  <p className="text-on-surface-variant mt-4 whitespace-pre-line leading-relaxed text-base md:text-lg">{selected.details}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {(selected.tech || []).map((t, i) => (
                      <span key={i} className="bg-surface-container-highest px-3 py-1 rounded-sm text-[10px] font-label text-primary uppercase">{t}</span>
                    ))}
                  </div>
                  {selected.link && (
                    <div className="mt-6 md:mt-8">
                      <a onClick={(e) => e.stopPropagation()} href={selected.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-900 px-4 md:px-5 py-2 md:py-3 rounded-lg font-semibold shadow-xl hover:scale-105 transition-transform">
                        <span>{selected.linkLabel ?? 'Open'}</span>
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
