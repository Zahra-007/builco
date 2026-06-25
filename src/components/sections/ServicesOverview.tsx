import Link from 'next/link'
import { ArrowRight, Building2, Map, PenTool, ClipboardList, Users, Hammer } from 'lucide-react'
import { services } from '@/data/content'

const iconMap: Record<string, React.ReactNode> = {
  Building2:     <Building2 size={28} />,
  Map:           <Map size={28} />,
  PenTool:       <PenTool size={28} />,
  ClipboardList: <ClipboardList size={28} />,
  Users:         <Users size={28} />,
  Hammer:        <Hammer size={28} />,
}

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-brand-light">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label">What We Do</p>
          <h2 className="section-title mb-4">Comprehensive Construction Services</h2>
          <div className="gold-divider mx-auto" />
          <p className="text-brand-steel mt-6 max-w-xl mx-auto leading-relaxed">
            From initial land assessment to final handover, we offer a full spectrum of
            construction and development services under one roof.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="card p-8 group"
            >
              <div className="text-brand-gold mb-5 group-hover:scale-110 transition-transform duration-200">
                {iconMap[service.icon]}
              </div>
              <h3 className="text-xl font-display font-semibold text-brand-dark mb-3">
                {service.title}
              </h3>
              <p className="text-brand-steel text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <ul className="space-y-1 mb-6">
                {service.features.map((f) => (
                  <li key={f} className="text-xs text-brand-steel flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/services" className="btn-primary">
            View All Services
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
