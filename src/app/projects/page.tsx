import type { Metadata } from 'next'
import Image from 'next/image'
import { projects } from '@/data/content'
import CTABanner from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore our portfolio of completed construction and development projects.',
}

export default function ProjectsPage() {
  return (
    <>
      {/* Header */}
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">Our Portfolio</p>
          <h1 className="section-title-light text-5xl">Projects</h1>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="group overflow-hidden card">
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-dark/40 group-hover:bg-brand-dark/20 transition-colors" />
                  <span className="absolute top-4 left-4 bg-brand-gold text-brand-dark text-xs font-semibold px-3 py-1 uppercase tracking-wide">
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs text-brand-steel mb-1">
                    {project.location} · {project.year}
                  </p>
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

      <CTABanner />
    </>
  )
}
