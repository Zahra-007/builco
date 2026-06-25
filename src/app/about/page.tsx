import type { Metadata } from 'next'
import { siteConfig } from '@/data/content'
import CTABanner from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about our story, team, and commitment to construction excellence.',
}

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">Who We Are</p>
          <h1 className="section-title-light text-5xl">About Us</h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label">Our Story</p>
            <h2 className="section-title mb-4">Built on Integrity Since {siteConfig.founded}</h2>
            <div className="gold-divider" />
            <p className="text-brand-steel mt-6 mb-4 leading-relaxed">
              Founded in {siteConfig.founded}, {siteConfig.name} began as a small residential contractor with a
              simple mission: deliver exceptional quality on every build. Over the years, we grew
              into a full-service construction and land development firm serving clients across the
              region.
            </p>
            <p className="text-brand-steel mb-4 leading-relaxed">
              Our team of licensed engineers, architects, and project managers brings together
              decades of experience across residential, commercial, infrastructure, and land
              development projects.
            </p>
            <p className="text-brand-steel leading-relaxed">
              We believe that great construction is built on trust — trust earned through
              transparency, precision, and consistently delivering on our promises.
            </p>
          </div>
          <div
            className="h-[420px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80')",
            }}
          />
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto text-center">
          <p className="section-label">Our Values</p>
          <h2 className="section-title mb-4">The Principles We Build By</h2>
          <div className="gold-divider mx-auto mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'Honest communication and transparent dealings on every project.' },
              { title: 'Quality', desc: 'Uncompromising standards from foundation to final finish.' },
              { title: 'Innovation', desc: 'Embracing modern methods and materials to build better.' },
            ].map((v) => (
              <div key={v.title} className="p-8 bg-white">
                <div className="gold-divider mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-brand-dark mb-3">{v.title}</h3>
                <p className="text-brand-steel text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
