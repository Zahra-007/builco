import type { Metadata } from 'next'
import { Building2, Map, PenTool, ClipboardList, Users, Hammer } from 'lucide-react'
import { services } from '@/data/content'
import CTABanner from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Full-service construction, land development, design, and project management.',
}

const iconMap: Record<string, React.ReactNode> = {
  Building2:     <Building2 size={36} />,
  Map:           <Map size={36} />,
  PenTool:       <PenTool size={36} />,
  ClipboardList: <ClipboardList size={36} />,
  Users:         <Users size={36} />,
  Hammer:        <Hammer size={36} />,
}

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1541976590-713941681591?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">What We Offer</p>
          <h1 className="section-title-light text-5xl">Our Services</h1>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.id} id={service.id} className="bg-white p-10 card group">
              <div className="text-brand-gold mb-6 group-hover:scale-110 transition-transform duration-200">
                {iconMap[service.icon]}
              </div>
              <h2 className="font-display text-2xl font-semibold text-brand-dark mb-3">
                {service.title}
              </h2>
              <div className="gold-divider mb-5" />
              <p className="text-brand-steel leading-relaxed mb-6">{service.description}</p>
              <ul className="grid grid-cols-2 gap-2">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-brand-steel">
                    <span className="w-2 h-2 bg-brand-gold rounded-full shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
