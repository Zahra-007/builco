import type { Metadata } from 'next'
import CTABanner from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  title: 'Mission & Vision',
  description: 'Our mission, vision, and the values that drive our work.',
}

export default function MissionVisionPage() {
  return (
    <>
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1541976590-713941681591?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">Purpose & Direction</p>
          <h1 className="section-title-light text-5xl">Mission & Vision</h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-10 bg-brand-dark">
            <div className="gold-divider mb-6" />
            <h2 className="section-title-light text-3xl mb-5">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              To deliver exceptional construction and land development services that exceed client
              expectations — built on integrity, expertise, and a relentless commitment to quality.
              We aim to transform visions into enduring structures that stand the test of time.
            </p>
          </div>
          <div className="p-10 bg-brand-gold">
            <div className="w-16 h-1 bg-brand-dark mb-6" />
            <h2 className="text-3xl font-display font-bold text-brand-dark mb-5">Our Vision</h2>
            <p className="text-brand-dark/80 leading-relaxed">
              To be the most trusted and respected construction and development firm in the region —
              recognized for our innovation, craftsmanship, and the lasting positive impact our
              projects have on communities and the built environment.
            </p>
          </div>
        </div>

        <div className="container mx-auto mt-16">
          <div className="text-center mb-12">
            <p className="section-label">Core Principles</p>
            <h2 className="section-title mb-4">What Guides Us Every Day</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Safety First', desc: 'Zero compromise on site safety for our team and clients.' },
              { title: 'Sustainability', desc: 'Building with responsibility toward future generations.' },
              { title: 'Collaboration', desc: 'Partnering closely with clients, architects, and communities.' },
              { title: 'Excellence', desc: 'Every detail matters. We deliver to the highest standard.' },
            ].map((p) => (
              <div key={p.title} className="p-8 bg-brand-light text-center">
                <div className="gold-divider mx-auto mb-4" />
                <h3 className="font-display font-semibold text-brand-dark text-lg mb-3">{p.title}</h3>
                <p className="text-sm text-brand-steel leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
