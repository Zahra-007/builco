import type { Metadata } from 'next'
import { Star } from 'lucide-react'
import { testimonials, siteConfig } from '@/data/content'
import CTABanner from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Read what our clients say about working with us.',
}

export default function TestimonialsPage() {
  return (
    <>
      <section
        className="relative pt-40 pb-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/80" />
        <div className="relative container mx-auto">
          <p className="section-label">Client Stories</p>
          <h1 className="section-title-light text-5xl">Testimonials</h1>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-brand-gold py-8">
        <div className="container mx-auto flex flex-wrap justify-center gap-10 text-center">
          <div>
            <p className="text-3xl font-display font-bold text-brand-dark">{siteConfig.clientsSatisfied}</p>
            <p className="text-xs text-brand-dark/70 uppercase tracking-wider">Happy Clients</p>
          </div>
          <div>
            <p className="text-3xl font-display font-bold text-brand-dark">4.9/5</p>
            <p className="text-xs text-brand-dark/70 uppercase tracking-wider">Average Rating</p>
          </div>
          <div>
            <p className="text-3xl font-display font-bold text-brand-dark">98%</p>
            <p className="text-xs text-brand-dark/70 uppercase tracking-wider">Would Recommend</p>
          </div>
        </div>
      </div>

      <section className="py-20 bg-brand-charcoal">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-brand-dark p-8 relative">
              <span className="absolute top-6 right-8 text-brand-gold/20 font-display text-7xl leading-none select-none">
                &ldquo;
              </span>
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-brand-gold fill-brand-gold" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 relative z-10">{t.content}</p>
              <div className="border-t border-gray-700 pt-5">
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-brand-gold text-xs mt-0.5">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
