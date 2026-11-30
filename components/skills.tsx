import { Layers, Database, Globe, Smartphone, Cloud, HardDrive, Code2, ShieldCheck } from 'lucide-react'

const skills = [
    {
        name: 'Architecture',
        icon: <Layers size={24} />,
        details: 'Microservices · Clean Architecture · Event-Driven (Kafka, Redis)',
    },
    {
        name: 'Backend',
        icon: <Database size={24} />,
        details: 'Node.js · Nest.js · Laravel · Express · REST APIs · GraphQL',
    },
    {
        name: 'Frontend',
        icon: <Code2 size={24} />,
        details: 'React · Next.js · Angular · Redux · Tailwind CSS',
    },
    {
        name: 'Mobile',
        icon: <Smartphone size={24} />,
        details: 'Flutter (Provider, Riverpod) · React Native',
    },
    {
        name: 'Cloud / DevOps',
        icon: <Cloud size={24} />,
        details: 'AWS · Amazon S3 · Docker · Azure · CI/CD · NGINX · Hostinger · Senior VPS & cPanel Deployment',
    },
    {
        name: 'Databases',
        icon: <HardDrive size={24} />,
        details: 'PostgreSQL · MongoDB · MySQL · Redis',
    },
    {
        name: 'Languages',
        icon: <Globe size={24} />,
        details: 'JavaScript · TypeScript · Python · PHP · Dart · Java · SQL',
    },
    {
        name: 'Security & Quality',
        icon: <ShieldCheck size={24} />,
        details: 'JWT · RBAC · OAuth2 · Automated Testing · OpenAPI / Swagger · Git & GitHub',
    },
]

export default function Skills() {
    return (
        <section className="py-32 bg-surface" id="skills">
            <div className="max-w-7xl mx-auto px-12">
                <div className="text-center space-y-4 mb-20">
                    <span className="font-label text-primary uppercase tracking-[0.2em] text-sm font-bold">Arsenal</span>
                    <h2 className="font-headline text-5xl font-bold text-white">Technical Expertise</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {skills.map((skill, idx) => (
                        <div key={idx} className="group p-6 bg-surface-container-low rounded-xl border border-outline-variant/10 text-center hover:bg-surface-container-high transition-all duration-300">
                            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-on-primary-fixed transition-all duration-300">
                                {skill.icon}
                            </div>
                            <p className="font-label text-sm font-bold text-white mb-1">{skill.name}</p>
                            <p className="text-sm text-on-surface-variant/80">{skill.details}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
