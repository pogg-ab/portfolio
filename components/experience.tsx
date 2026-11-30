export default function Experience() {
  return (
    <section id="experience" className="container px-4 sm:px-6 lg:px-8 py-20">
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <span className="hidden lg:block absolute left-12 top-0 h-full w-[2px] bg-outline-variant/20" aria-hidden="true" />
        <div className="pl-0 lg:pl-20">
          <h3 className="text-sm font-medium text-accent">TIMELINE</h3>
          <h2 className="text-4xl font-headline font-bold text-white mt-3">Professional Experience</h2>

          <div className="mt-8 flow-root">
            <div className="-mb-8">
              <div className="relative pb-8">
                {/* timeline line moved to center */}

                {/* Experience Card 1 */}
                <div className="relative pl-0 lg:pl-20">
                  <div className="static lg:absolute left-6 top-0 w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center ring-8 ring-accent/10 z-60 mb-4 lg:mb-0 mx-auto lg:mx-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                    </svg>
                  </div>

                  <div className="rounded-xl bg-surface-container-low/60 border border-outline-variant/10 p-6 shadow-lg backdrop-blur-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xs font-semibold text-accent">2023 · Addis Ababa, Ethiopia</div>
                        <h4 className="text-xl font-bold text-white mt-2">Software Engineer Intern</h4>
                        <div className="text-sm text-on-surface-variant font-medium">Ministry of Innovation</div>
                      </div>
                    </div>

                    <p className="mt-4 text-on-surface-variant/90 leading-relaxed">Digital Directory System: built a full-stack "Office Guidance & Navigation" application to streamline visitor experiences and department lookup.</p>

                    <ul className="mt-4 space-y-3 list-none text-on-surface-variant/80">
                      <li className="flex items-start">
                        <span className="mr-3 mt-1 text-accent">•</span>
                        <span><strong>MERN Stack:</strong> Responsive React frontend with Node.js/Express backend and MongoDB for structured directory data.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-3 mt-1 text-accent">•</span>
                        <span><strong>Data Modeling:</strong> Designed schemas for departments, offices, and personnel with efficient query patterns.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-3 mt-1 text-accent">•</span>
                        <span><strong>UX for Kiosks:</strong> Focused on accessibility and fast search for public-facing terminals.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Experience Card 2 */}
                <div className="relative pl-0 lg:pl-20 mt-8">
                  <div className="static lg:absolute left-6 top-0 w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center ring-8 ring-accent/10 z-60 mb-4 lg:mb-0 mx-auto lg:mx-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3v4h6v-4c0-1.657-1.343-3-3-3z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4a4 4 0 100 8 4 4 0 000-8z" />
                    </svg>
                  </div>

                  <div className="rounded-xl bg-surface-container-low/60 border border-outline-variant/10 p-6 shadow-lg backdrop-blur-sm">
                    <div>
                      <div className="text-xs font-semibold text-accent">JUNE 2024 — AUG 2024 · Addis Ababa</div>
                      <h4 className="text-xl font-bold text-white mt-2">Mobile Application Developer Intern</h4>
                      <div className="text-sm text-on-surface-variant font-medium">Skylink Technologies</div>
                    </div>

                    <p className="mt-4 text-on-surface-variant/90 leading-relaxed">Contributed to the Skylink mobile app using Flutter — focused on UI components, offline sync, and performance improvements.</p>
                  </div>
                </div>

                {/* Experience Card 3 */}
                <div className="relative pl-0 lg:pl-20 mt-8">
                  <div className="static lg:absolute left-6 top-0 w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center ring-8 ring-accent/10 z-60 mb-4 lg:mb-0 mx-auto lg:mx-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v4a1 1 0 001 1h3v6h10v-6h3a1 1 0 001-1V7" />
                    </svg>
                  </div>

                  <div className="rounded-xl bg-surface-container-low/60 border border-outline-variant/10 p-6 shadow-lg backdrop-blur-sm">
                    <div>
                      <div className="text-xs font-semibold text-accent">2024 — Present · Addis Ababa, Ethiopia</div>
                      <h4 className="text-xl font-bold text-white mt-2">Software Engineer (Full-Stack &amp; Mobile)</h4>
                      <div className="text-sm text-on-surface-variant font-medium">Skylink Technologies</div>
                    </div>

                    <p className="mt-4 text-on-surface-variant/90 leading-relaxed">Architecting scalable microservices, event-driven backends, and production-grade web &amp; mobile applications across Skylink Technologies.</p>

                    <ul className="mt-4 space-y-3 list-none text-on-surface-variant/80">
                      <li className="flex items-start">
                        <span className="mr-3 mt-1 text-accent">•</span>
                        <span><strong>Frontend &amp; Mobile:</strong> React, Next.js, Angular, Redux, Tailwind CSS, and Flutter (Provider, Riverpod).</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-3 mt-1 text-accent">•</span>
                        <span><strong>Microservices &amp; Backend:</strong> Nest.js, Node.js, Laravel, Express, Clean Architecture, and Kafka event-driven systems.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-3 mt-1 text-accent">•</span>
                        <span><strong>DB &amp; Performance:</strong> PostgreSQL, MySQL, MongoDB, and Redis caching to reduce latency.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-3 mt-1 text-accent">•</span>
                        <span><strong>Cloud &amp; DevOps:</strong> AWS, Amazon S3, Azure, Docker, CI/CD, NGINX, Hostinger, and Senior VPS &amp; cPanel deployment.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="pl-0 lg:pl-20">
          <h3 className="text-sm font-medium text-accent">ACADEMICS</h3>
          <h2 className="text-4xl font-headline font-bold text-white mt-3">Education History</h2>

          <div className="mt-8">
            <div className="flex items-start space-x-4">
              <div className="w-3 h-3 rounded-full bg-outline-variant/30 mt-2" />
              <div>
                <div className="text-xs font-semibold text-accent">BSc Software Engineering · Exp. 2025</div>
                <h4 className="text-xl font-bold text-white mt-1">Adama Science and Technology University</h4>
                <div className="text-sm text-on-surface-variant font-medium">Adama, Ethiopia</div>

                <p className="mt-4 text-on-surface-variant/90 leading-relaxed">Diabetic Aid Project: Full-stack mobile platform (Flutter, Node.js) with Machine Learning for real-time health monitoring and patient-doctor communication.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
