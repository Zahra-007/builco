import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { projects } from '@/data/content'

export default function ProjectsPreview() {
  const featured = projects.slice(0, 3)

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="section-label">Our Work</p>
            <h2 className="section-title">Featured Projects</h2>
            <div className="gold-divider" />
          </div>
          <Link href="/projects" className="btn-outline shrink-0">
            All Projects
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project) => (
            <div key={project.id} className="group overflow-hidden card">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/20 transition-colors duration-300" />
                <span className="absolute top-4 left-4 bg-brand-gold text-brand-dark text-xs font-semibold px-3 py-1 uppercase tracking-wide">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs text-brand-steel mb-1">{project.location} · {project.year}</p>
                <h3 className="font-display font-semibold text-lg text-brand-dark mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-brand-steel leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
